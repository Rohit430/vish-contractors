/**
 * Vish Contractors — Optional Portfolio CMS (Google Sheets + Google Drive)
 *
 * Tabs auto-created on first run: Projects, Testimonials, Config, Leads
 * Deploy as Web App (Execute as: Me, Who has access: Anyone) and paste the /exec URL
 * into public/index.html -> PORTFOLIO_CONFIG.sheetsCmsUrl.
 */

var SCHEMA = {
  Projects: ['id', 'title', 'category', 'location', 'scope', 'status', 'year', 'imageUrl', 'summary'],
  Testimonials: ['id', 'clientName', 'role', 'project', 'quote'],
  Leads: ['id', 'date', 'name', 'phone', 'projectType', 'location', 'message']
};

function doGet(e) {
  var p = (e && e.parameter) ? e.parameter : {};
  if (p.action === 'image' && p.fileId) {
    return jsonOut_(getDriveImage_(p.fileId));
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureTab_(ss, 'Projects', SCHEMA.Projects);
    ensureTab_(ss, 'Testimonials', SCHEMA.Testimonials);
    ensureTab_(ss, 'Leads', SCHEMA.Leads);
    return jsonOut_({
      status: 'ok',
      projects: readSheet_(ss, 'Projects', SCHEMA.Projects),
      testimonials: readSheet_(ss, 'Testimonials', SCHEMA.Testimonials),
      config: readConfig_(ss)
    });
  } catch (err) {
    return jsonOut_({ status: 'error', message: String(err) });
  }
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);
    if (data && data.action === 'submitLead') {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sh = ensureTab_(ss, 'Leads', SCHEMA.Leads);
      var tz = ss.getSpreadsheetTimeZone() || 'Asia/Kolkata';
      sh.appendRow([
        'lead_' + Date.now(),
        Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm'),
        String(data.name || ''),
        String(data.phone || ''),
        String(data.projectType || ''),
        String(data.location || ''),
        String(data.message || '')
      ]);
      return jsonOut_({ status: 'ok' });
    }
    return jsonOut_({ status: 'error', message: 'Unknown action' });
  } catch (err) {
    return jsonOut_({ status: 'error', message: String(err) });
  }
}

function ensureTab_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sh;
}

function readSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) return [];
  var vals = sh.getDataRange().getValues();
  if (!vals || vals.length < 2) return [];
  var cols = vals[0].map(function (c) { return String(c || '').trim(); });
  var rows = [];
  for (var i = 1; i < vals.length; i++) {
    var row = vals[i];
    var obj = {};
    var hasAny = false;
    for (var j = 0; j < headers.length; j++) {
      var k = headers[j];
      var ci = cols.indexOf(k);
      var v = ci >= 0 ? row[ci] : '';
      if (v !== '' && v !== null && v !== undefined) hasAny = true;
      obj[k] = v === null || v === undefined ? '' : String(v);
    }
    if (hasAny) rows.push(obj);
  }
  return rows;
}

function readConfig_(ss) {
  var sh = ss.getSheetByName('Config');
  if (!sh) {
    sh = ss.insertSheet('Config');
    sh.getRange(1, 1, 4, 2).setValues([
      ['phoneDisplay', ''],
      ['whatsappNumber', ''],
      ['email', ''],
      ['city', 'Mumbai & MMR']
    ]);
    return {};
  }
  var vals = sh.getDataRange().getValues();
  var out = {};
  for (var i = 0; i < vals.length; i++) {
    var k = String(vals[i][0] || '').trim();
    if (k) out[k] = String(vals[i][1] || '').trim();
  }
  return out;
}

function getDriveImage_(fileId) {
  try {
    var f = DriveApp.getFileById(String(fileId));
    var b = f.getBlob();
    return {
      status: 'ok',
      mimeType: b.getContentType() || 'image/jpeg',
      base64: Utilities.base64Encode(b.getBytes())
    };
  } catch (err) {
    return { status: 'error', message: String(err) };
  }
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
