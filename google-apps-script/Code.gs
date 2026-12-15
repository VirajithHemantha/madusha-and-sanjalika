// RSVP + Wishes receiver for the Madusha & Sanjalika wedding site.
// Paste this into Extensions > Apps Script of the spreadsheet, then deploy as a web app
// (see google-apps-script/README.md).
//
// RSVPs and wishes are saved to two separate tabs, created automatically with headers.

const SPREADSHEET_ID = "1aLhXdqfvYFOcX0pXCxYnHhA4anuf8w5K7Ai7MXC-zPo";
const HEADER_BG = "#4A0E17";

const SHEETS = {
  rsvp: {
    name: "RSVP",
    headers: ["Timestamp", "Name", "Mobile", "Attending", "Guests", "Invited As"],
    widths: [170, 200, 140, 100, 80, 200],
  },
  wish: {
    name: "Wishes",
    headers: ["Timestamp", "Name", "Wish", "Invited As"],
    widths: [170, 200, 480, 200],
  },
};

// Creates both tabs with styled headers. Safe to run more than once.
function setup() {
  getSheet_("rsvp");
  getSheet_("wish");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const type = data.type === "wish" ? "wish" : "rsvp";
    const name = clean_(data.name, 120);
    const invitedAs = clean_(data.invitedAs, 120);
    if (!name) return json_({ ok: false, error: "Name is required." });

    if (type === "wish") {
      const message = String(data.message || "").trim().slice(0, 1000);
      if (!message) return json_({ ok: false, error: "Message is required." });
      // Leading apostrophe stops a wish starting with = + - @ being read as a formula
      getSheet_("wish").appendRow([new Date(), safe_(name), safe_(message), safe_(invitedAs)]);
      return json_({ ok: true });
    }

    const attending = data.attending === "yes" ? "Yes" : data.attending === "no" ? "No" : "";
    if (!attending) return json_({ ok: false, error: "Attendance is required." });
    const guests = attending === "Yes" ? Math.min(Math.max(parseInt(data.guests, 10) || 1, 1), 20) : 0;
    // Leading apostrophe keeps the sheet from dropping the 0 in 07X numbers
    const phone = String(data.phone || "").replace(/[^\d+ ]/g, "").trim().slice(0, 20);

    getSheet_("rsvp").appendRow([new Date(), safe_(name), phone ? "'" + phone : "", attending, guests, safe_(invitedAs)]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, message: "RSVP & wishes endpoint is running." });
}

// Returns the tab for "rsvp" or "wish", creating it and its header row if missing.
function getSheet_(type) {
  const cfg = SHEETS[type];
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(cfg.name);
  if (!sheet) sheet = ss.insertSheet(cfg.name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, cfg.headers.length).setValues([cfg.headers])
      .setFontWeight("bold").setBackground(HEADER_BG).setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.getRange("A:A").setNumberFormat("dd MMM yyyy, hh:mm a");
    cfg.widths.forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });
    if (type === "wish") sheet.getRange("C:C").setWrap(true);
  }
  return sheet;
}

function clean_(value, max) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
}

function safe_(text) {
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
