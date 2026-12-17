import { randomUUID } from 'node:crypto';
import { env } from '../config/env.js';
import { saveMessage } from '../services/messageStore.js';
import { sendContactEmail } from '../services/emailService.js';

function getEmailFailureResponse(emailResult) {
  const directEmail = env.contactToEmail;

  if (emailResult.reason === 'not_configured' || emailResult.reason === 'invalid_url') {
    return {
      status: 503,
      code: 'EMAIL_NOT_CONFIGURED',
      message: `Email delivery is not set up on the server yet. Please email Saud directly at ${directEmail}.`,
    };
  }

  if (emailResult.reason === 'timeout') {
    return {
      status: 504,
      code: 'EMAIL_TIMEOUT',
      message: `The email service took too long to respond. Please try again in a moment or email Saud directly at ${directEmail}.`,
    };
  }

  if (emailResult.reason === 'apps_script_error' && emailResult.appsScriptError === 'EMAIL_SEND_FAILED') {
    return {
      status: 502,
      code: 'EMAIL_SEND_FAILED',
      message: `The email service could not send your message right now. Please try again later or email Saud directly at ${directEmail}.`,
    };
  }

  if (emailResult.reason === 'invalid_response') {
    return {
      status: 502,
      code: 'EMAIL_SERVICE_INVALID_RESPONSE',
      message: `Your message was not confirmed as sent. Please try again or email Saud directly at ${directEmail}.`,
    };
  }

  return {
    status: 502,
    code: 'EMAIL_DELIVERY_FAILED',
    message: `Your message could not be emailed right now. Please try again or email Saud directly at ${directEmail}.`,
  };
}

export async function submitContact(req, res) {
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: String(req.body.name).trim().replace(/\s+/g, ' '),
    email: String(req.body.email).trim().toLowerCase(),
    phone: String(req.body.phone || '').trim().replace(/\s+/g, ' '),
    subject: String(req.body.subject || '').trim().replace(/\s+/g, ' ') || 'General enquiry',
    message: String(req.body.message).trim(),
  };

  try {
    await saveMessage(record);
  } catch (error) {
    console.error('[contact] Could not save message backup:', error.message);
  }

  const emailResult = await sendContactEmail(record);

  if (!emailResult.delivered) {
    const failure = getEmailFailureResponse(emailResult);

    console.error(
      `[contact] Email not confirmed for message ${record.id}: ${emailResult.reason} (${emailResult.appsScriptError || emailResult.statusCode || 'no details'})`
    );

    return res.status(failure.status).json({
      success: false,
      delivered: false,
      code: failure.code,
      message: failure.message,
    });
  }

  return res.status(201).json({
    success: true,
    delivered: true,
    message: 'Thank you. Your message has been sent to Saud.',
  });
}
