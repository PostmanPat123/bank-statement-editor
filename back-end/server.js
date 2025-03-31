const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const File = require("./models/File"); // Import File model
const path = require("path");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// ✅ Serve static files from the 'uploads' directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// increase payload size for large pdfs
app.use(express.json({ limit: "100mb" })); // JSON requests
app.use(express.urlencoded({ extended: true, limit: "100mb" })); // Form data

app.get("/", (req, res) => {
    res.send(" 🏦💹💸 BANK STATEMENT SECTIONS API 🚀 : STATUS OPERATIONAL SUCCESS ✅");
});

// Routes
app.use("/api/auth", require("./api/auth"));
app.use("/api/upload", require("./api/upload"));
app.use("/api/edit", require("./api/edit"));
app.use("/api/download", require("./api/download"));
app.use("/api/files", require("./api/files"));

// ✅ Add `/api/files` Route to Fetch Uploaded Files
app.get("/api/files", async (req, res) => {
    try {
        const files = await File.find();
        res.json(files);
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(7000, () => console.log("✅ Server running on port 7000"));
