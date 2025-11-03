const express = require("express");
const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname)));

app.get("/encurtar", (req, res) => {
  const { destino } = req.query;
  if (!destino) return res.send("Faltou o link de destino!");
  const encurtado = `https://gsencurtador.glitch.me/${Buffer.from(destino).toString("base64")}`;
  res.send(`Seu link encurtado: ${encurtado}`);
});

app.get("/:id", (req, res) => {
  const link = Buffer.from(req.params.id, "base64").toString("utf8");
  res.redirect(link);
});

app.listen(3000, () => console.log("GS Encurtador rodando em http://localhost:3000"));
