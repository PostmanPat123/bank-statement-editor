const fs = require("fs");
const pdfParse = require("pdf-parse");

const extractTransactionsFromPDF = async (filePath) => {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
};

module.exports = { extractTransactionsFromPDF };
