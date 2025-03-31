const { PDFDocument } = require("pdf-lib");
const fs = require("fs");

const editPDF = async (filePath, edits) => {
  const pdfBytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const pages = pdfDoc.getPages();
  
  edits.forEach(({ page, text, x, y, size }) => {
    pages[page].drawText(text, { x, y, size });
  });

  const modifiedPdfBytes = await pdfDoc.save();
  fs.writeFileSync(filePath, modifiedPdfBytes);
};

module.exports = { editPDF };
