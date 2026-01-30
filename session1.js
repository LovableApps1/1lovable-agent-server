// session1.js
const http = require("http");

function enviarPrompt(prompt, sessionName) {
  const data = JSON.stringify({ prompt });

  const options = {
    hostname: "localhost",
    port: 3000,
    path: "/prompt",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
    },
  };

  const req = http.request(options, (res) => {
    let body = "";
    res.on("data", (chunk) => (body += chunk));
    res.on("end", () => console.log(`${sessionName} -> Resposta:`, body));
  });

  req.on("error", (err) => console.error(`${sessionName} -> Erro:`, err));

  req.write(data);
  req.end();
}

// Enviar prompt da Session 1
enviarPrompt("Olá da Session 1", "Session 1");
