const chatbox = document.getElementById("chatbox");

function addMessage(message, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.innerText = message;

    chatbox.appendChild(msgDiv);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function botReply(userText) {
    userText = userText.toLowerCase();

    if (userText.includes("hello")) {
        return "Hello! How can I help you?";
    }
    else if (userText.includes("help")) {
        return "How can I assist you?";
    }
    else if (userText.includes("contact")) {
        return "Contact me @chatbot.com.";
    }
    else if (userText.includes("bye")) {
        return "Goodbye! Have a nice day.";
    }
    else {
        return "Sorry, I don't understand that.";
    }
}

function sendMessage() {
    const userInput = document.getElementById("userInput");
    const text = userInput.value.trim();

    if (text === "") return;

    addMessage(text, "user");

    const response = botReply(text);

    setTimeout(() => {
        addMessage(response, "bot");
    }, 500);

    userInput.value = "";
}

document.getElementById("userInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});