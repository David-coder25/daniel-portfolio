const SHEET_NAME = "Contact Requests";
const HEADERS = [
  "Sno",
  "RequestedOn",
  "Name",
  "Email",
  "ProjectType",
  "BudgetRange",
  "Message",
];

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    const payload = JSON.parse(e.postData.contents);
    const name = requiredText(payload.name, "Name", 120);
    const email = requiredText(payload.email, "Email", 254);
    const message = requiredText(payload.message, "Message", 5000);
    const type = optionalText(payload.type, 100);
    const budget = optionalText(payload.budget, 100);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Enter a valid email address.");
    }

    lock.waitLock(10000);

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet =
      spreadsheet.getSheetByName(SHEET_NAME) ||
      spreadsheet.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    } else {
      const currentHeaders = sheet
        .getRange(1, 1, 1, HEADERS.length)
        .getValues()[0];

      if (HEADERS.some((header, index) => currentHeaders[index] !== header)) {
        throw new Error(
          `The first row of "${SHEET_NAME}" must be: ${HEADERS.join(", ")}`,
        );
      }
    }

    const lastRow = sheet.getLastRow();
    const serialNumbers =
      lastRow > 1
        ? sheet.getRange(2, 1, lastRow - 1, 1).getValues().flat()
        : [];
    const sno =
      Math.max(0, ...serialNumbers.map(Number).filter(Number.isFinite)) + 1;
    const requestedOn = new Date();
    const nextRow = lastRow + 1;

    sheet
      .getRange(nextRow, 1, 1, HEADERS.length)
      .setValues([
        [
          sno,
          requestedOn,
          safeSheetText(name),
          safeSheetText(email),
          safeSheetText(type),
          safeSheetText(budget),
          safeSheetText(message),
        ],
      ]);
    sheet
      .getRange(nextRow, 2)
      .setNumberFormat("yyyy-mm-dd hh:mm:ss");
    SpreadsheetApp.flush();

    return jsonResponse({
      ok: true,
      sno: sno,
      requestedOn: requestedOn.toISOString(),
    });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: String(error) });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function requiredText(value, label, maxLength) {
  const text = optionalText(value, maxLength);
  if (!text) {
    throw new Error(`${label} is required.`);
  }
  return text;
}

function optionalText(value, maxLength) {
  if (typeof value !== "string") {
    return "";
  }

  const text = value.trim();
  if (text.length > maxLength) {
    throw new Error(`A submitted field is longer than ${maxLength} characters.`);
  }
  return text;
}

function safeSheetText(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
