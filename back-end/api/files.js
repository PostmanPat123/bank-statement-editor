const express = require("express");
const router = express.Router();
const BankStatement = require("../models/BankStatement");

router.get("/", async (req, res) => {
    try {
        const files = await BankStatement.find().select("originalFileName uploadedAt");
        res.json({ files });
    } catch (error) {
        res.status(500).json({ error: "Error fetching files" });
    }
});

module.exports = router;
