const ExcelJS = require("exceljs");
const fs = require("fs");

const extractTransactionsFromExcel = async (filePath) => {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(1);

  const transactions = [];
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber > 1) { // Skip header row
      transactions.push({
        date: row.getCell(1).value,
        description: row.getCell(2).value,
        refNo: row.getCell(3).value,
        debit: parseFloat(row.getCell(4).value) || 0,
        credit: parseFloat(row.getCell(5).value) || 0,
        balance: parseFloat(row.getCell(6).value) || 0
      });
    }
  });

  return transactions;
};

const editExcelFile = async (filePath, edits) => {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(1);

  edits.forEach(({ rowNumber, colNumber, newValue }) => {
    worksheet.getRow(rowNumber).getCell(colNumber).value = newValue;
  });

  await workbook.xlsx.writeFile(filePath);
};

module.exports = { extractTransactionsFromExcel, editExcelFile };
