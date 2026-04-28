function sendMessage() {
  let input = document.getElementById("user-input");
  let text = input.value.trim();

  if (text === "") return;

  addMessage(text, "user");
  input.value = "";

  setTimeout(() => {
    let response = getBotReply(text);
    addMessage(response, "bot");
  }, 500);
}

function addMessage(text, type) {
  let chatBox = document.getElementById("chat-box");

  let msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.innerText = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(input) {
  input = input.toLowerCase();

  if (input.includes("hello")) return "hello mera bacha kasa ha tu?";
  if (input.includes("how are you")) return "ladlay ma theek tu suna";
  if (input.includes("name")) return "gup gup gup is my name putar";
  if (input.includes("bye")) return "ja ja dafa ho";
  function getBotReply(input) {
  input = input.toLowerCase();

  const responses = [
    { key: "hello", reply: "hello mera bacha kasa ha tu?" },
    { key: "hi", reply: "Hi there! 😊" },
    { key: "how are you", reply: "ladlay ma theek tu suna?" },
    { key: "name", reply: "gup gup gup is my name putar" },
    { key: "joke", reply: "Why don’t programmers like nature? Too many bugs 🐛" },
    { key: "help", reply: "Ask me anything simple like greetings or jokes." }

  ];

  for (let i = 0; i < responses.length; i++) {
    if (input.includes(responses[i].key)) {
      return responses[i].reply;
    }
  }

  return "I'm still learning new things 🤖";
}

  return "I don't understand that yet, but I'm learning!";
}