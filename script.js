/* Appointment Form */

#appointment {
    max-width: 600px;
    margin: 30px auto;
}

#appointment form {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

#appointment label {
    font-weight: bold;
    color: #055c63;
}

#appointment input,
#appointment select {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 15px;
    width: 100%;
}

#appointment input:focus,
#appointment select:focus {
    outline: 2px solid #087f8c;
}

#appointment button {
    padding: 14px;
    font-size: 16px;
}
/* Homepage Welcome Banner */

.hero {
    background: linear-gradient(135deg, #087f8c, #055c63);
    color: white;
    padding: 80px 30px;
    text-align: center;
    border-radius: 0;
    width: 100%;
    margin: 0;
}

.hero-content {
    max-width: 750px;
    margin: auto;
}

.hero h2 {
    color: white;
    font-size: 36px;
    margin-bottom: 20px;
}

.hero p {
    font-size: 18px;
    line-height: 1.8;
}

.hero-button {
    display: inline-block;
    background-color: white;
    color: #055c63;
    padding: 14px 25px;
    margin-top: 20px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

.hero-button:hover {
    background-color: #b8f2e6;
}

document.getElementById("appointmentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;

    const confirmationBox = document.getElementById("bookingConfirmation");
    confirmationBox.textContent = `Thank you, ${name}! Your ${service} appointment on ${date} is confirmed. We will reach you at ${phone}.`;
    confirmationBox.style.display = "block";
    confirmationBox.style.marginTop = "15px";
    confirmationBox.style.padding = "15px 18px";
    confirmationBox.style.backgroundColor = "#e8f7f7";
    confirmationBox.style.color = "#055c63";
    confirmationBox.style.borderLeft = "4px solid #087f8c";
    confirmationBox.style.borderRadius = "8px";
    confirmationBox.style.fontWeight = "bold";
    confirmationBox.style.lineHeight = "1.5";
    confirmationBox.style.textAlign = "left";

    this.reset();
});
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
