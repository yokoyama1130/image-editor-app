const express = require("express");
const app = express();
const port = 3000;

// publicフォルダ内のCSSや画像を読み込めるようにする
app.use(express.static("public"));

// EJSをテンプレートエンジンとして設定する
app.set("view engine", "ejs");

// トップページへのGETリクエスト
app.get("/", (req, res) => {
    res.send("こんにちは");
    // res.render("home");
});

app.listen(port, () => {
    console.log("サーバー起動しました");
});
