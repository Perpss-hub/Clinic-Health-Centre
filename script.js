



// Open and close the chat window
function toggleChat() {
    const chat = document.getElementById("chatWindow");

    if (chat.style.display === "block") {
        chat.style.display = "none";
    } else {
        chat.style.display = "block";
    }
}

// Send and receive messages
function sendMessage() {
    const input = document.getElementById("userMessage");
    const messages = document.getElementById("chatMessages");

    const userText = input.value.trim();

    if (userText === "") {
        return;
    }

    // Display user's message
    const userMessage = document.createElement("p");
    userMessage.className = "user-message";
    userMessage.textContent = userText;
    messages.appendChild(userMessage);

    // Prepare chatbot response
    const message = userText.toLowerCase();
    let reply = "Sorry, I don't understand. Please contact our clinic for more information.";

    if (message.includes("hello") || message.includes("hi")) {
        reply = "Hello! Welcome to Clinic Health Centre. How can we help you?";
    } else if (message.includes("service")) {
        reply = "We offer consultation, laboratory and maternal healthcare services.";
    } else if (message.includes("hour") || message.includes("open")) {
        reply = "Our sample opening hours are Monday to Friday, 8 AM to 5 PM, and Saturday, 9 AM to 1 PM. Please confirm with the clinic.";
    } else if (message.includes("appointment") || message.includes("book")) {
        reply = "You can book an appointment using our appointment booking section on the website.";
    } else if (message.includes("location") || message.includes("where")) {
        reply = "Please visit our Contact Us section for the clinic's location.";
    } else if (message.includes("thank")) {
        reply = "You're welcome! We are happy to help.";
    }

    // Display chatbot response
    const botMessage = document.createElement("p");
    botMessage.className = "bot-message";
    botMessage.textContent = reply;
    messages.appendChild(botMessage);

    // Clear input and scroll to latest message
    input.value = "";
    messages.scrollTop = messages.scrollHeight;
}
console.log("Chatbot JavaScript is working!");