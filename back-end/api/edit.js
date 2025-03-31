const express = require("express");
const path = require("path");
const fs = require("fs");
const { PDFDocument, rgb } = require("pdf-lib"); // ✅ Import pdf-lib
const BankStatement = require("../models/BankStatement");
const { applyFormula } = require("../utils/formulaProcessor");

const router = express.Router();

// ✅ Serve PDF for Editing
router.get("/:fileName", (req, res) => {
  const filePath = path.join(__dirname, "../uploads", req.params.fileName);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found ❌" });
  }

  res.sendFile(filePath);
});

// ✅ Edit PDF Text Content
router.put("/:fileName", async (req, res) => {
  try {
    const { edits } = req.body;
    const filePath = path.join(__dirname, "../uploads", req.params.fileName);

    // ✅ Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found ❌" });
    }

    // ✅ Validate edits input
    if (!Array.isArray(edits) || edits.length === 0) {
      return res.status(400).json({ error: "Invalid edit data ❌" });
    }

    console.log("📄 Loading PDF:", filePath);

    // ✅ Load existing PDF
    const existingPdfBytes = fs.readFileSync(filePath);
    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    const pages = pdfDoc.getPages();

    // ✅ Modify PDF text
    edits.forEach(({ page, oldText, newText }) => {
      if (page >= pages.length || page < 0) {
        console.error(`🚨 Page ${page} does not exist in the document.`);
        return;
      }

      const textContent = pages[page].getTextContent();
      const updatedText = textContent.items
        .map(item => (item.str === oldText ? newText : item.str))
        .join(" ");

      console.log(`✅ Replacing "${oldText}" with "${newText}" on page ${page}`);

      pages[page].drawText(updatedText, {
        x: 50,
        y: 500,
        size: 12,
        color: rgb(0, 0, 0),
      });
    });

    // ✅ Save modified PDF
    const updatedPdfBytes = await pdfDoc.save();
    fs.writeFileSync(filePath, updatedPdfBytes);

    console.log("✅ PDF successfully updated:", filePath);
    res.json({ message: "✅ PDF updated successfully", filePath });
  } catch (error) {
    console.error("❌ Edit PDF Error:", error);
    res.status(500).json({ error: "Internal server error ❌", details: error.message });
  }
});

// ✅ Bulk Edit Transactions using Formulas (No change)
router.post("/bulk-edit", async (req, res) => {
  try {
    const { statementId, formula } = req.body;
    const statement = await BankStatement.findById(statementId);

    if (!statement) {
      return res.status(404).json({ error: "Bank statement not found ❌" });
    }

    statement.transactions = applyFormula(statement.transactions, formula);
    await statement.save();

    res.json({ message: "✅ Bulk edit applied successfully", statement });
  } catch (error) {
    console.error("Bulk Edit Error:", error);
    res.status(500).json({ error: "Internal server error ❌" });
  }
});

module.exports = router;
