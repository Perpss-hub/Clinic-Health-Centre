<<<<<<< HEAD
// WAIT FOR THE PAGE TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // APPOINTMENT FORM
    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {
        appointmentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const service = document.getElementById("service").value;
            const date = document.getElementById("date").value;

            const confirmationBox =
                document.getElementById("bookingConfirmation");

            confirmationBox.textContent =
                `Thank you, ${name}! Your appointment request for ${service} on ${date} has been received. We will contact you at ${phone}.`;

            confirmationBox.style.display = "block";
            confirmationBox.style.marginTop = "15px";
            confirmationBox.style.padding = "15px";
            confirmationBox.style.backgroundColor = "#e8f7f7";
            confirmationBox.style.color = "#055c63";
            confirmationBox.style.borderLeft = "4px solid #087f8c";
            confirmationBox.style.borderRadius = "8px";

            appointmentForm.reset();
        });
    }

    // CHATBOT ELEMENTS
    const chatButton = document.getElementById("chatButton");
    const closeChat = document.getElementById("closeChat");
    const chatWindow = document.getElementById("chatWindow");
    const sendButton = document.getElementById("sendMessage");
    const userInput = document.getElementById("userMessage");
    const chatMessages = document.getElementById("chatMessages");

    // OPEN CHAT
    if (chatButton) {
        chatButton.addEventListener("click", function () {
            chatWindow.style.display = "block";
        });
    }

    // CLOSE CHAT
    if (closeChat) {
        closeChat.addEventListener("click", function () {
            chatWindow.style.display = "none";
        });
    }

    // SEND CHAT MESSAGE
    function sendChatMessage() {
        const userText = userInput.value.trim();

        if (userText === "") {
            return;
        }

        const userMessage = document.createElement("p");
        userMessage.className = "user-message";
        userMessage.textContent = userText;

        chatMessages.appendChild(userMessage);

        const message = userText.toLowerCase();
        let reply = "Sorry, I don't understand. Please contact our clinic for more information.";

=======

// WAIT FOR THE PAGE TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // APPOINTMENT FORM
    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {
        appointmentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const service = document.getElementById("service").value;
            const date = document.getElementById("date").value;

            const confirmationBox =
                document.getElementById("bookingConfirmation");

            confirmationBox.textContent =
                `Thank you, ${name}! Your appointment request for ${service} on ${date} has been received. We will contact you at ${phone}.`;

            confirmationBox.style.display = "block";
            confirmationBox.style.marginTop = "15px";
            confirmationBox.style.padding = "15px";
            confirmationBox.style.backgroundColor = "#e8f7f7";
            confirmationBox.style.color = "#055c63";
            confirmationBox.style.borderLeft = "4px solid #087f8c";
            confirmationBox.style.borderRadius = "8px";

            appointmentForm.reset();
        });
    }

    // CHATBOT ELEMENTS
    const chatButton = document.getElementById("chatButton");
    const closeChat = document.getElementById("closeChat");
    const chatWindow = document.getElementById("chatWindow");
    const sendButton = document.getElementById("sendMessage");
    const userInput = document.getElementById("userMessage");
    const chatMessages = document.getElementById("chatMessages");

    // OPEN CHAT
    if (chatButton) {
        chatButton.addEventListener("click", function () {
            chatWindow.style.display = "block";
        });
    }

    // CLOSE CHAT
    if (closeChat) {
        closeChat.addEventListener("click", function () {
            chatWindow.style.display = "none";
        });
    }

    // SEND CHAT MESSAGE
    function sendChatMessage() {
        const userText = userInput.value.trim();

        if (userText === "") {
            return;
        }

        const userMessage = document.createElement("p");
        userMessage.className = "user-message";
        userMessage.textContent = userText;

        chatMessages.appendChild(userMessage);

        const message = userText.toLowerCase();
        let reply = "Sorry, I don't understand. Please contact our clinic for more information.";

>>>>>>> dbece70eeb35dbc400f6e4a16dbeae903649f4f1
        if (message.includes("hello") || message.includes("hi")) {
            reply = "Hello! Welcome to Afyacare Clinic. How can we help you?";
        } else if (message.includes("service")) {
            reply = "We offer consultation, laboratory, maternal, child healthcare, family planning, immunization and other services.";
        } else if (message.includes("hour") || message.includes("open")) {
            reply = "We are open Monday to Friday, 8 AM to 5 PM, and Saturday, 9 AM to 1 PM.";
        } else if (message.includes("appointment") || message.includes("book")) {
            reply = "You can request an appointment using the booking form on our website.";
        } else if (message.includes("location") || message.includes("where")) {
            reply = "Please contact the clinic for directions and location details.";
        } else if (message.includes("thank")) {
            reply = "You're welcome! We are happy to help.";
        } else if (message.includes("emergency")) {
            reply = "For a medical emergency, seek immediate assistance from an appropriate emergency healthcare provider.";
        }

        const botMessage = document.createElement("p");
        botMessage.className = "bot-message";
        botMessage.textContent = reply;

        chatMessages.appendChild(botMessage);

        userInput.value = "";
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    if (sendButton) {
        sendButton.addEventListener("click", sendChatMessage);
    }

    // SEND MESSAGE USING ENTER
    if (userInput) {
        userInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                sendChatMessage();
            }
        });
    }

    // CLOSE CHAT USING ESCAPE
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && chatWindow) {
            chatWindow.style.display = "none";
        }
    });

    console.log("Afyacare Clinic website JavaScript is working!");
<<<<<<< HEAD
});
=======
});
>>>>>>> dbece70eeb35dbc400f6e4a16dbeae903649f4f1
