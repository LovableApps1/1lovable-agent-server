// server.js
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/prompt" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      console.log("Recebido do cliente:", body);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ mensagem: "Prompt recebido!" }));
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
  }
});

server.listen(3000, () => console.log("🚀 Servidor rodando na porta 3000"));
