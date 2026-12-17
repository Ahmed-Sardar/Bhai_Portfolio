import { env, isGoogleAppsScriptConfigured } from '../config/env.js';

const REQUEST_TIMEOUT_MS = 12000;
const MAX_REDIRECTS = 5;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

function isTrustedAppsScriptUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);

    if (url.protocol !== 'https:') {
      return false;
    }

    const host = url.hostname.toLowerCase();

    return (
      host === 'script.google.com' ||
      host === 'script.googleusercontent.com' ||
      host.endsWith('.googleusercontent.com')
    );
  } catch {
    return false;
  }
}

function buildPayload(message) {
  const payload = {
    name: message.name,
    email: message.email,
    phone: message.phone || '',
    subject: message.subject || 'General enquiry',
    message: message.message,
    submittedAt: message.createdAt,
  };

  if (env.googleAppsScript.sharedSecret) {
    payload.secret = env.googleAppsScript.sharedSecret;
  }

  return payload;
}

async function fetchAppsScript(initialUrl, payload, signal) {
  let currentUrl = initialUrl;
  let method = 'POST';
  let body = JSON.stringify(payload);
  let headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  let redirectCount = 0;

  while (true) {
    let response;

    try {
      response = await fetch(currentUrl, {
        method,
        headers,
        body: method === 'POST' ? body : undefined,
        redirect: 'manual',
        signal,
      });
    } catch (error) {
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        return { ok: false, reason: 'timeout', statusCode: null };
      }

      return { ok: false, reason: 'network_error', statusCode: null };
    }

    if (!REDIRECT_STATUSES.has(response.status)) {
      return { ok: true, response };
    }

    const location = response.headers.get('location');

    if (response.body) {
      try {
        await response.body.cancel();
      } catch {
        // Ignore cleanup errors on redirect responses.
      }
    }

    if (!location) {
      return { ok: false, reason: 'redirect_without_location', statusCode: response.status };
    }

    if (redirectCount >= MAX_REDIRECTS) {
      return { ok: false, reason: 'too_many_redirects', statusCode: response.status };
    }

    let nextUrl;

    try {
      nextUrl = new URL(location, currentUrl).href;
    } catch {
      return { ok: false, reason: 'invalid_redirect', statusCode: response.status };
    }

    if (!isTrustedAppsScriptUrl(nextUrl)) {
      return { ok: false, reason: 'untrusted_redirect', statusCode: response.status };
    }

    if (
      response.status === 303 ||
      ((response.status === 301 || response.status === 302) && method === 'POST')
    ) {
      method = 'GET';
      body = undefined;
      headers = { Accept: 'application/json' };
    }

    currentUrl = nextUrl;
    redirectCount += 1;
  }
}

export async function sendContactEmail(message) {
  if (!isGoogleAppsScriptConfigured()) {
    return {
      delivered: false,
      reason: 'not_configured',
      statusCode: null,
      appsScriptError: null,
    };
  }

  const scriptUrl = env.googleAppsScript.url;

  if (!isTrustedAppsScriptUrl(scriptUrl)) {
    return {
      delivered: false,
      reason: 'invalid_url',
      statusCode: null,
      appsScriptError: null,
    };
  }

  const payload = buildPayload(message);
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const result = await fetchAppsScript(scriptUrl, payload, signal);

  if (!result.ok) {
    console.error(
      `[email] Apps Script request failed for message ${message.id}: ${result.reason} (HTTP ${result.statusCode ?? 'n/a'}).`
    );

    return {
      delivered: false,
      reason: result.reason,
      statusCode: result.statusCode ?? null,
      appsScriptError: null,
    };
  }

  const { response } = result;
  const contentType = (response.headers.get('content-type') || '').toLowerCase();

  if (contentType.includes('text/html')) {
    console.error(
      `[email] Apps Script returned HTML instead of JSON for message ${message.id} (HTTP ${response.status}).`
    );

    return {
      delivered: false,
      reason: 'invalid_response',
      statusCode: response.status,
      appsScriptError: null,
    };
  }

  let rawBody;

  try {
    rawBody = await response.text();
  } catch {
    console.error(`[email] Could not read the Apps Script response for message ${message.id}.`);

    return {
      delivered: false,
      reason: 'response_read_error',
      statusCode: response.status,
      appsScriptError: null,
    };
  }

  let data;

  try {
    data = JSON.parse(rawBody);
  } catch {
    console.error(
      `[email] Apps Script returned a non-JSON response for message ${message.id} (HTTP ${response.status}).`
    );

    return {
      delivered: false,
      reason: 'invalid_response',
      statusCode: response.status,
      appsScriptError: null,
    };
  }

  if (!response.ok) {
    console.error(
      `[email] Apps Script returned HTTP ${response.status} for message ${message.id}.`
    );

    return {
      delivered: false,
      reason: 'http_error',
      statusCode: response.status,
      appsScriptError: null,
    };
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    console.error(`[email] Apps Script returned an invalid JSON payload for message ${message.id}.`);

    return {
      delivered: false,
      reason: 'invalid_response',
      statusCode: response.status,
      appsScriptError: null,
    };
  }

  if (data.success !== true) {
    const errorCode =
      typeof data.error === 'string' && data.error.trim()
        ? data.error.trim().slice(0, 64)
        : 'UNKNOWN_ERROR';

    console.error(
      `[email] Apps Script did not confirm delivery for message ${message.id}: ${errorCode}.`
    );

    return {
      delivered: false,
      reason: 'apps_script_error',
      statusCode: response.status,
      appsScriptError: errorCode,
    };
  }

  console.log(`[email] Apps Script confirmed mail delivery for message ${message.id}.`);

  return {
    delivered: true,
    statusCode: response.status,
    appsScriptError: null,
  };
}
