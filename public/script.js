const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const question = userInput.value.trim();
  if (!question) return;

  addMessage(question, "user");
  userInput.value = "";

  addMessage("Thinking...", "bot");

  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });

    const data = await res.json();

    // replace last "Thinking..." bubble
    const lastBot = [...document.querySelectorAll(".message.bot")].pop();
    if (lastBot && lastBot.textContent === "Thinking...") {
      lastBot.remove();
    }

    addMessage(data.answer, "bot");
  } catch (e) {
    addMessage("Error contacting server.", "bot");
  }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") sendMessage();
});
