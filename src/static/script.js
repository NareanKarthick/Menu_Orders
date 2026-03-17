const ws = new WebSocket("ws://localhost:8000/ws");
const chatBox = document.getElementById("chat-box");

ws.onmessage = function(event) {
    addMessage("bot", event.data);
};

function sendMessage() {
    const input = document.getElementById("messageInput");
    const message = input.value.trim();

    if (message === "") return;

    addMessage("user", message);
    ws.send(message);

    input.value = "";
}

function addMessage(sender, text) {
    const msgWrapper = document.createElement("div");
    msgWrapper.classList.add("message", sender);

    // Avatar
    const avatar = document.createElement("img");
    avatar.classList.add("avatar");

    // Content wrapper
    const content = document.createElement("div");

    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    bubble.textContent = text;

    const time = document.createElement("div");
    time.classList.add("time");
    time.textContent = getCurrentTime();

    content.appendChild(bubble);
    content.appendChild(time);

    // Set avatar + order
    if (sender === "user") {
        avatar.src = "https://cdn-icons-png.flaticon.com/512/847/847969.png";

        msgWrapper.appendChild(content);
        msgWrapper.appendChild(avatar);

    } else {
        avatar.src = "https://cdn-icons-png.flaticon.com/512/4712/4712109.png";

        msgWrapper.appendChild(avatar);
        msgWrapper.appendChild(content);
    }

    chatBox.appendChild(msgWrapper);
    chatBox.scrollTop = chatBox.scrollHeight;
}
// Time function
function getCurrentTime() {
    const now = new Date();
    return now.getHours() + ":" + 
           String(now.getMinutes()).padStart(2, "0");
}

// Enter key support
document.getElementById("messageInput")
.addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});