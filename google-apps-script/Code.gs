/**
 * Saud Sardar Portfolio — Contact Form Email Relay
 *
 * Setup:
 * 1. Deploy as a Web App.
 * 2. Execute as: Me (the Gmail account that should receive and send the email).
 * 3. Who has access: Anyone.
 * 4. Copy the Web App URL ending in /exec into GOOGLE_APPS_SCRIPT_URL on the server.
 *
 * Optional:
 * Set a Script Property named SHARED_SECRET and the same value in the server
 * environment variable APPS_SCRIPT_SHARED_SECRET to require a shared secret.
 */

var RECIPIENT_EMAIL = 'saud.sardar20689@gmail.com';
var SENDER_NAME = 'Saud Sardar Portfolio';
var DEFAULT_SUBJECT = 'General enquiry';

var MAX_BODY_CHARS = 20000;
var MAX_NAME_LENGTH = 100;
var MAX_EMAIL_LENGTH = 254;
var MAX_PHONE_LENGTH = 30;
var MAX_SUBJECT_LENGTH = 150;
var MAX_MESSAGE_LENGTH = 3000;

function doGet() {
  return jsonResponse({
    success: false,
    error: 'METHOD_NOT_ALLOWED',
    message: 'Use a POST request with a JSON body.',
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || typeof e.postData.contents !== 'string') {
      return failure('INVALID_REQUEST', 'Request body is missing.');
    }

    var rawBody = e.postData.contents;

    if (rawBody.length > MAX_BODY_CHARS) {
      return failure('PAYLOAD_TOO_LARGE', 'Request body is too large.');
    }

    var payload;

    try {
      payload = JSON.parse(rawBody);
    } catch (parseError) {
      return failure('INVALID_JSON', 'Request body must be valid JSON.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return failure('INVALID_REQUEST', 'Request body must be a JSON object.');
    }

    var expectedSecret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
    expectedSecret = expectedSecret ? String(expectedSecret).trim() : '';

    if (expectedSecret && !constantTimeEquals(String(payload.secret || ''), expectedSecret)) {
      return failure('UNAUTHORIZED', 'Request is not authorized.');
    }

    if (
      payload.website !== undefined &&
      payload.website !== null &&
      String(payload.website).trim() !== ''
    ) {
      return failure('SPAM_DETECTED', 'Submission rejected.');
    }

    var name = singleLine(payload.name);
    var email = singleLine(payload.email).toLowerCase();
    var phone = singleLine(payload.phone);
    var subject = singleLine(payload.subject);
    var message = multiLine(payload.message);

    if (name.length < 2 || name.length > MAX_NAME_LENGTH) {
      return failure('VALIDATION_ERROR', 'Name must be between 2 and 100 characters.');
    }

    if (email.length > MAX_EMAIL_LENGTH || !isValidEmail(email)) {
      return failure('VALIDATION_ERROR', 'A valid email address is required.');
    }

    if (phone && (phone.length > MAX_PHONE_LENGTH || !isValidPhone(phone))) {
      return failure('VALIDATION_ERROR', 'Phone number is invalid.');
    }

    if (!subject) {
      subject = DEFAULT_SUBJECT;
    }

    if (subject.length > MAX_SUBJECT_LENGTH) {
      return failure('VALIDATION_ERROR', 'Subject is too long.');
    }

    if (message.length < 10 || message.length > MAX_MESSAGE_LENGTH) {
      return failure('VALIDATION_ERROR', 'Message must be between 10 and 3000 characters.');
    }

    var now = new Date();
    var timeZone = Session.getScriptTimeZone();
    var submittedAt =
      Utilities.formatDate(now, timeZone, 'dd MMM yyyy, HH:mm:ss z') +
      ' (' +
      now.toISOString() +
      ')';

    var subjectLine = 'Portfolio enquiry: ' + subject;
    var plainBody = buildPlainTextEmail(name, email, phone, subject, submittedAt, message);
    var htmlBody = buildHtmlEmail(name, email, phone, subject, submittedAt, message);

    try {
      MailApp.sendEmail({
        to: RECIPIENT_EMAIL,
        replyTo: email,
        name: SENDER_NAME,
        subject: subjectLine,
        body: plainBody,
        htmlBody: htmlBody,
      });
    } catch (sendError) {
      console.error(
        'MailApp.sendEmail failed: ' +
          (sendError && sendError.message ? sendError.message : String(sendError))
      );

      return failure('EMAIL_SEND_FAILED', 'The email could not be sent.');
    }

    return jsonResponse({
      success: true,
      message: 'Email sent successfully.',
    });
  } catch (error) {
    console.error(
      'Unhandled error in doPost: ' + (error && error.message ? error.message : String(error))
    );

    return failure('INTERNAL_ERROR', 'Unable to process the request.');
  }
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function failure(code, message) {
  return jsonResponse({
    success: false,
    error: code,
    message: message,
  });
}

function asString(value) {
  return typeof value === 'string' ? value : '';
}

function singleLine(value) {
  return asString(value)
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function multiLine(value) {
  return asString(value)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function isValidEmail(email) {
  if (email.length < 3 || email.length > MAX_EMAIL_LENGTH) {
    return false;
  }

  if (/[\r\n]/.test(email)) {
    return false;
  }

  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(
    email
  );
}

function isValidPhone(phone) {
  return /^[0-9+()\-.\s]+$/.test(phone);
}

function constantTimeEquals(first, second) {
  if (first.length !== second.length) {
    return false;
  }

  var difference = 0;

  for (var index = 0; index < first.length; index += 1) {
    difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
  }

  return difference === 0;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildPlainTextEmail(name, email, phone, subject, submittedAt, message) {
  return [
    'Saud,',
    '',
    'You received a new message through your portfolio contact form.',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + (phone || 'Not provided'),
    'Subject: ' + subject,
    'Submitted: ' + submittedAt,
    '',
    'Message:',
    message,
    '',
    'Reply directly to this email to contact ' + name + '.',
  ].join('\n');
}

function buildHtmlEmail(name, email, phone, subject, submittedAt, message) {
  var safeName = escapeHtml(name);
  var safeEmail = escapeHtml(email);
  var safePhone = escapeHtml(phone || 'Not provided');
  var safeSubject = escapeHtml(subject);
  var safeSubmittedAt = escapeHtml(submittedAt);
  var safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>',
    '<body style="margin:0;padding:0;background:#F7F6F2;font-family:Arial,Helvetica,sans-serif;color:#252A30;">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F7F6F2;padding:32px 16px;">',
    '<tr><td align="center">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#FFFFFF;border-top:4px solid #B49A69;">',
    '<tr><td style="padding:32px 36px 8px 36px;">',
    '<p style="margin:0 0 8px 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B49A69;font-weight:bold;">Portfolio Enquiry</p>',
    '<h1 style="margin:0;font-family:Georgia,\'Times New Roman\',serif;font-size:28px;font-weight:normal;color:#14263D;">New message for Saud Sardar</h1>',
    '</td></tr>',
    '<tr><td style="padding:20px 36px 8px 36px;">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;line-height:1.6;">',
    '<tr><td style="width:110px;padding:6px 0;color:#6B7280;">Name</td><td style="padding:6px 0;font-weight:bold;color:#14263D;">' +
      safeName +
      '</td></tr>',
    '<tr><td style="padding:6px 0;color:#6B7280;">Email</td><td style="padding:6px 0;"><a href="mailto:' +
      safeEmail +
      '" style="color:#14263D;">' +
      safeEmail +
      '</a></td></tr>',
    '<tr><td style="padding:6px 0;color:#6B7280;">Phone</td><td style="padding:6px 0;">' +
      safePhone +
      '</td></tr>',
    '<tr><td style="padding:6px 0;color:#6B7280;">Subject</td><td style="padding:6px 0;">' +
      safeSubject +
      '</td></tr>',
    '<tr><td style="padding:6px 0;color:#6B7280;">Submitted</td><td style="padding:6px 0;">' +
      safeSubmittedAt +
      '</td></tr>',
    '</table>',
    '</td></tr>',
    '<tr><td style="padding:22px 36px 32px 36px;">',
    '<p style="margin:0 0 8px 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#6B7280;font-weight:bold;">Message</p>',
    '<div style="padding:18px 20px;background:#F7F6F2;border-left:3px solid #B49A69;font-size:15px;line-height:1.7;word-break:break-word;">' +
      safeMessage +
      '</div>',
    '</td></tr>',
    '<tr><td style="padding:16px 36px 24px 36px;border-top:1px solid #E9E8E3;font-size:12px;color:#6B7280;">',
    'Reply directly to this email to contact ' + safeName + '.',
    '</td></tr>',
    '</table>',
    '</td></tr>',
    '</table>',
    '</body>',
    '</html>',
  ].join('');
}
