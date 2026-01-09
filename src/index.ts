import express from "express";
import path from "path";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("home", {
    pages: [
      { name: "XSS", url: "/xss" },
    ],
  });
});

app.get("/xss", (req, res) => {
  res.render("xss");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});