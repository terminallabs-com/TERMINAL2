const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const EXCEL_PATHS = [
  path.join(__dirname, '..', '..', 'submissions.xlsx'),
  path.join(__dirname, '..', '..', '..', 'frontend', 'public', 'submissions.xlsx'),
];

function saveSubmissionToExcel(sheetName, dataRow) {
  for (const filePath of EXCEL_PATHS) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      let workbook;
      let existingData = [];

      if (fs.existsSync(filePath)) {
        try {
          workbook = XLSX.readFile(filePath);
          const existingSheet = workbook.Sheets[sheetName];
          if (existingSheet) {
            existingData = XLSX.utils.sheet_to_json(existingSheet);
          }
        } catch (e) {
          workbook = XLSX.utils.book_new();
        }
      } else {
        workbook = XLSX.utils.book_new();
      }

      if (!workbook.SheetNames) {
        workbook.SheetNames = [];
      }
      if (!workbook.Sheets) {
        workbook.Sheets = {};
      }

      existingData.push(dataRow);
      const updatedWorksheet = XLSX.utils.json_to_sheet(existingData);

      if (!workbook.SheetNames.includes(sheetName)) {
        XLSX.utils.book_append_sheet(workbook, updatedWorksheet, sheetName);
      } else {
        workbook.Sheets[sheetName] = updatedWorksheet;
      }

      XLSX.writeFile(workbook, filePath);
      console.log(`[Excel Service] Successfully saved to ${filePath}`);
    } catch (err) {
      console.error(`[Excel Service Error at ${filePath}]:`, err.message);
    }
  }
}

function getExcelFilePath() {
  for (const filePath of EXCEL_PATHS) {
    if (fs.existsSync(filePath)) {
      return filePath;
    }
  }
  return null;
}

module.exports = {
  saveSubmissionToExcel,
  getExcelFilePath,
};
