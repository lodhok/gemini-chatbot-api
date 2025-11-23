const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  // Kirim pesan ke backend
  fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      conversation: [{ role: 'user', text: userMessage }],
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.result) {
        appendMessage('bot', data.result);
      } else if (data.error) {
        appendMessage('bot', `Error: ${data.error}`);
      }
    })
    .catch((error) => {
      appendMessage('bot', `Error: ${error.message}`);
    });
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
