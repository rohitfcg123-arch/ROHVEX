const SHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const NOTIFY_EMAIL = 'taxxpath@gmail.com';

function doPost(e) {
  try {
    const data = e.parameter || {};
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];

    if (!data.fullName || !data.phone || !data.service) {
      throw new Error('Missing required fields');
    }

    sheet.appendRow([
      new Date(),
      clean_(data.fullName),
      clean_(data.businessName),
      clean_(data.phone),
      clean_(data.email),
      clean_(data.service),
      clean_(data.otherService),
      clean_(data.details)
    ]);

    const subject = 'New ROHVEX website enquiry: ' + clean_(data.fullName);
    const body = [
      'A new project enquiry was submitted on the ROHVEX website.',
      '',
      'Name: ' + clean_(data.fullName),
      'Business: ' + clean_(data.businessName),
      'Phone: ' + clean_(data.phone),
      'Email: ' + clean_(data.email),
      'Service: ' + clean_(data.service),
      'Other service: ' + clean_(data.otherService),
      '',
      'Project details:',
      clean_(data.details)
    ].join('\n');

    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);

    return ContentService.createTextOutput('OK')
      .setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput('ERROR: ' + err.message)
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

function clean_(value) {
  return String(value || '').trim().slice(0, 2000);
}

/* Run this once from the Apps Script editor to add column headings. */
function setupSheet() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sheet.appendRow([
    'Submitted At',
    'Full Name',
    'Business Name',
    'Phone',
    'Email',
    'Service Required',
    'Other Service',
    'Project Details'
  ]);
}
