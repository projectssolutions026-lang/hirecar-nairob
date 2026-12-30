/** Deploy as a Google Apps Script web app. Set Script Property LEADS_WEBHOOK_SECRET to match Netlify. */
// Keep visitor text as text: stops =, +, -, @ being read as a formula.
function safeCell(v) {
  return typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const expected = PropertiesService.getScriptProperties().getProperty('LEADS_WEBHOOK_SECRET') || '';
  const supplied = (e && e.parameter && e.parameter.secret) || '';
  // Apps Script web apps do not reliably expose custom headers; use ?secret=... in the webhook URL if a secret is enabled.
  if (expected && supplied !== expected) return ContentService.createTextOutput(JSON.stringify({ok:false})).setMimeType(ContentService.MimeType.JSON);
  const d = JSON.parse((e.postData && e.postData.contents) || '{}');
  const headers = ['Submitted at','Booking ref','Name','WhatsApp','Vehicle','Pickup location','Pickup date','Return date','Duration','Driver option','Personal/Corporate','Company','Notes','Estimate low','Estimate high','Source page','UTM source','UTM medium','UTM campaign','UTM content','Consent','Status','Assigned fleet','Service','Specific pickup'];
  const values = [d.submitted_at,d.booking_ref,d.name,d.phone,d.vehicle,d.pickup,d.start,d.end,d.duration,d.driver,d.type,d.company,d.notes,d.estimate_low,d.estimate_high,d.source_page,d.utm_source,d.utm_medium,d.utm_campaign,d.utm_content,d.consent,'New','',d.service,d.pickupOther].map(safeCell);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads') || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Leads');
  if (sheet.getLastRow() === 0) sheet.appendRow(headers);
  else sheet.getRange(1,1,1,headers.length).setValues([headers]);
  sheet.appendRow(values);
  const last = sheet.getLastRow(); if (d.type === 'corporate' || d.duration === 'Monthly') sheet.getRange(last,1,1,headers.length).setBackground('#fff2cc');
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
