const chatBtn = document.getElementById("chatBtn");
const chatBox = document.getElementById("chatBox");
const closeBtn = document.getElementById("closeBtn");

const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");

const userInput = document.getElementById("userInput");
const chatBody = document.getElementById("chatBody");


// -------------------------
// OPEN CHAT WINDOW
// -------------------------
chatBtn.addEventListener("click", () => {
  chatBox.classList.add("active");
});


// -------------------------
// CLOSE CHAT WINDOW
// -------------------------
closeBtn.addEventListener("click", () => {
  chatBox.classList.remove("active");
});


// -------------------------
// ADD MESSAGE TO CHAT BODY
// -------------------------
function addMessage(text, type) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("msg", type);
  msgDiv.innerText = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}


// -------------------------
// SPEECH TO TEXT (MIC)
// -------------------------
let recognition;

if ("webkitSpeechRecognition" in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    userInput.value = event.results[0][0].transcript;
  };

  recognition.onerror = () => {
    addMessage("❌ Microphone permission denied or error.", "bot");
  };
}

micBtn.addEventListener("click", () => {
  if (!recognition) {
    addMessage("❌ Speech Recognition not supported in this browser.", "bot");
    return;
  }

  recognition.start();
  addMessage("🎤 Listening...", "bot");
});


// -------------------------
// SEND MESSAGE FUNCTION
// -------------------------
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  try {
    const response = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: message })
    });

    const data = await response.json();
    addMessage(data.reply, "bot");

  } catch (error) {
    addMessage("❌ Server not responding. Try again later.", "bot");
  }
}


// -------------------------
// SEND BUTTON CLICK
// -------------------------
sendBtn.addEventListener("click", sendMessage);


// -------------------------
// ENTER KEY SEND
// -------------------------
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
