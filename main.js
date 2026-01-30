const sendBtn = document.getElementById('send');
const promptInput = document.getElementById('prompt');
const output = document.getElementById('output');

sendBtn.addEventListener('click', async () => {
  const prompt = promptInput.value;
  if (!prompt) return alert('Digite um prompt!');

  const res = await fetch('http://localhost:3000/prompt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });

  const data = await res.json();
  output.textContent = JSON.stringify(data, null, 2);
});
