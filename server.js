const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let doacoes = [
  {
    id: 1,
    alimento: "Arroz",
    descricao: "5kg de arroz"
  },
  {
    id: 2,
    alimento: "Feijão",
    descricao: "2kg de feijão"
  }
];

app.get("/doacoes", (req, res) => {
  res.json(doacoes);
});

app.post("/doacoes", (req, res) => {
  const novaDoacao = {
    id: doacoes.length + 1,
    ...req.body
  };

  doacoes.push(novaDoacao);

  res.status(201).json(novaDoacao);
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});