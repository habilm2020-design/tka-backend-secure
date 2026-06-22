const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "Backend TKA aktif 🚀" });
});

app.post("/login", (req, res) => {
  const { password } = req.body;

  if (password !== "ADMIN2026") {
    return res.status(401).json({ error: "Password salah" });
  }

  return res.json({ success: true, message: "Login OK" });
});

app.listen(3000, () => {
  console.log("Server jalan di port 3000");
});
