const express = require('express');
const crypto = require('crypto');
const app = express();
app.use(express.json());

let produtos = [
  { id: 1, nome: 'Notebook', preco: 3500 },
  { id: 2, nome: 'Mouse', preco: 150 },
];

// TODO: adicionar ETag + 304 Not Modified
app.get('/produtos', (req, res) => {
  // TODO: gerar ETag baseado no hash da lista
  // TODO: verificar If-None-Match header
  // TODO: retornar 304 se ETag não mudou
  res.json(produtos);
});

app.put('/produtos/:id', (req, res) => {
  const idx = produtos.findIndex(p => p.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ erro: 'Não encontrado' });
  produtos[idx] = { ...produtos[idx], ...req.body };
  res.json(produtos[idx]);
});

app.listen(3000);
