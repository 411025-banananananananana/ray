const sheetId = "1VQ5iavQyDieneu2yxXAS170IOjqUqSP0po2FacfuhyM";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById(sheetId).getSheets()[0];
    sheet.appendRow([
      data.word || '',
      data.translation || '',
      data.rootAnalysis || '',
      data.sentence || '',
      data.partOfSpeech || '',
      new Date(),
    ]);
    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doOptions(e) {
  return ContentService.createTextOutput('');
}
