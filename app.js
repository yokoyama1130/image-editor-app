const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const port = 3000;

app.use(express.static("public"));

app.set("view engine", "ejs");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/uploads");
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

app.get("/", (req, res) => {
    res.render("home");
});

app.post("/upload", upload.single("image"), (req, res) => {
    console.log(req.file);
    res.send("画像をアップロードできました！");
});

app.listen(port, () => {
    console.log(`http://localhost:${port} で起動しました！`);
});