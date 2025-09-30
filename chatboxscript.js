const sendButton = document.getElementById("send-button");
const messageInput = document.getElementById("message-input");
const chatMessages = document.getElementById("chat-messages");

sendButton.addEventListener("click", sendMessage);

function sendMessage() {
    const message = messageInput.value;
    if (message.trim() !== "") {
        appendMessage("", message, "sent-message");
        setTimeout(() => {
            appendMessage("", "Hello! How can I help you?", "received-message")
        }, 1000);

        messageInput.value = "";
    }
}

function appendMessage(sender, text, className) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", className);
    messageElement.innerHTML = `
        <div class="message-sender">${sender}</div>
        <div class="message-text">${text}</div>
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
