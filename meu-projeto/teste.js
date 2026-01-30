import fetch from "node-fetch";

const response = await fetch("http://localhost:3000/prompt", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt: "escreva algo legal" })
});

const data = await response.json();
console.log(data);
