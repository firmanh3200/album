const SHEET_NAME = 'Respons_DLS';
const HEADERS = [
  'timestamp','kabkota','jabatan','masaKerjaBps','masaKerjaTim',
  'layanan','frekuensi','kejelasan','respons','kompetensi','materi',
  'pendampingan','monitoring','dampak','koordinasi','bentuk2027',
  'kendala','kebutuhan','prioritas','praktikBaik','saran'
];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    if (!data.timestamp) data.timestamp = new Date().toISOString();
    const sheet = getSheet_();
    sheet.appendRow(HEADERS.map(function(h) {
      const v = data[h];
      return Array.isArray(v) ? v.join('; ') : (v || '');
    }));
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  const headers = values.shift() || HEADERS;
  const rows = values.map(function(row) {
    const obj = {};
    headers.forEach(function(h, i) { obj[h] = row[i]; });
    return obj;
  });
  const payload = JSON.stringify({ ok: true, rows: rows });
  const callback = e && e.parameter && e.parameter.callback;
  if (callback) {
    return ContentService
      .createTextOutput(callback + '(' + payload + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService
    .createTextOutput(payload)
    .setMimeType(ContentService.MimeType.JSON);
}