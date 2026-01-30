const http = require("http");

function enviarPrompt(prompt) {
  const data = JSON.stringify({ prompt });

  const options = {
    hostname: "localhost",
    port: 3000,
    path: "/prompt",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": data.length
    }
  };

  const req = http.request(options, (res) => {
    let body = "";
    res.on("data", chunk => (body += chunk));
    res.on("end", () => console.log("Resposta do servidor:", body));
  });

  req.on("error", err => console.error("Erro na requisição:", err));
  req.write(data);
  req.end();
}

// Teste
enviarPrompt("Olá, servidor!");
