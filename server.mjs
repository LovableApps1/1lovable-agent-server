import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // necessário para ler JSON do corpo

// Rota raiz para teste
app.get("/", (req, res) => {
  res.send("Servidor rodando! Use POST em /prompt");
});

// Endpoint POST /prompt
app.post("/prompt", (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Envie um 'prompt' no corpo da requisição." });
  }

  // Aqui você processa o prompt
  // Por enquanto, vamos apenas responder com uma mensagem simulada
  const resposta = `Você enviou: "${prompt}"`;

  res.json({ resposta });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
