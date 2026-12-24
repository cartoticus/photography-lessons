/**
 * Receives shared gear lists from the lessons site and keeps them in this Google Sheet.
 *
 * It lives inside the sheet (Extensions > Apps Script), not on the site. It can only add, change or
 * remove rows sent from the gear page. It never sends the contents of the sheet to anyone.
 *
 * @OnlyCurrentDoc
 */
var HEAD = ['Updated', 'Main camera', 'Other cameras', 'Lenses', 'Phones', 'Code'];
var MAX_ROWS = 5000;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var d = JSON.parse(e.postData.contents);
    if (!/^[0-9a-f-]{36}$/.test(String(d.id))) return reply(false);
    var sheet = tab('Gear', HEAD), codes = sheet.getRange(1, HEAD.length, sheet.getLastRow(), 1).getValues();
    var at = 0;
    for (var i = 1; i < codes.length; i++) if (codes[i][0] === d.id) at = i + 1;
    if (d.remove) {
      if (at) sheet.deleteRow(at);
    } else {
      var row = [clean(d.camera), clean(d.others), clean(d.lenses), clean(d.phones)];
      if (!row.join('')) return reply(false);
      if (!at && sheet.getLastRow() > MAX_ROWS) return reply(false);
      var cells = sheet.getRange(at || sheet.getLastRow() + 1, 1, 1, HEAD.length);
      cells.setNumberFormats([['yyyy-mm-dd', '@', '@', '@', '@', '@']]); // "@" is plain text, so nothing sent can run as a formula
      cells.setValues([[new Date()].concat(row, d.id)]);
    }
    count(sheet);
    return reply(true);
  } catch (err) {
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('The gear sheet is connected.'); }

/** Rebuilds the Totals tab: how many people have each item. */
function count(sheet) {
  var rows = sheet.getDataRange().getValues().slice(1), tally = {};
  rows.forEach(function (r) {
    [['Camera', [r[1], r[2]].join('\n')], ['Lens', r[3]], ['Phone', r[4]]].forEach(function (k) {
      String(k[1]).split('\n').filter(String).forEach(function (name) {
        var key = k[0] + '\n' + name;
        tally[key] = (tally[key] || 0) + 1;
      });
    });
  });
  var out = Object.keys(tally).map(function (k) { return k.split('\n').concat(tally[k]); })
    .sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : b[2] - a[2]; });
  var totals = tab('Totals', ['Type', 'Item', 'People']);
  if (totals.getLastRow() > 1) totals.getRange(2, 1, totals.getLastRow() - 1, 3).clearContent();
  if (out.length) {
    totals.getRange(2, 1, out.length, 2).setNumberFormat('@');
    totals.getRange(2, 1, out.length, 3).setValues(out);
  }
}

function tab(name, head) {
  var book = SpreadsheetApp.getActiveSpreadsheet(), sheet = book.getSheetByName(name);
  if (!sheet) {
    sheet = book.insertSheet(name);
    sheet.appendRow(head);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** One item per line, with odd characters and very long input cut off. */
function clean(v) {
  return [].concat(v || []).slice(0, 40).map(function (x) {
    return String(x).replace(/[\u0000-\u001f]/g, ' ').replace(/^[=+@\-\s]+/, '').slice(0, 80);
  }).filter(String).join('\n');
}

function reply(ok) { return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON); }
