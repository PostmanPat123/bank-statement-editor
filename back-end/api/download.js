const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Download Edited Bank Statement (PDF or Excel)
router.get("/download/:fileName", (req, res) => {
  const { fileName } = req.params;
  const filePath = path.join(__dirname, "../uploads", fileName);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found" });
  }

  res.download(filePath, fileName, (err) => {
    if (err) res.status(500).json({ error: "File download failed" });
  });
});

module.exports = router;
