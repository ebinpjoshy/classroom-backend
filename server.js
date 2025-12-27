require("dotenv").config();
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
});

const app = express();
app.use(express.json());

app.use(cors({
  origin: "*",
  methods: ["GET","POST"],
  allowedHeaders: ["Content-Type"]
}));

const upload = multer({ dest: "uploads/" });
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      console.log("❌ No file received");
      return res.status(400).json({ error: "No file received" });
    }
console.log("📥 File received:", req.file);

const result = await cloudinary.uploader.upload(req.file.path, {
  resource_type: "raw"
});


    console.log("✅ Uploaded to Cloudinary:", result.secure_url);

    res.json({
      url: result.secure_url,
      name: req.file.originalname
    });
  } catch (err) {
    console.error("🔥 Cloudinary Upload Error:", err);
    res.status(500).json({ error: err.message });
  }
});



app.listen(5000, () => console.log("Server running on port 5000"));
