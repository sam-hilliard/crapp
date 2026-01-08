import express from "express";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Crapp!!!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});