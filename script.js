// WAIT FOR THE PAGE TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // APPOINTMENT FORM (VALIDATE PHONE & EMAIL)
    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {
        appointmentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim().replace(/\s+/g, "");
            const service = document.getElementById("service").value;
            const date = document.getElementById("date").value;
            const confirmationBox = document.getElementById("bookingConfirmation");

            // Validation patterns
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            const phonePattern = /^(?:\+254|254|0)(?:7|1)\d{8}$/; // Valid Kenyan mobile number (e.g. 0731098210 or +254731098210)
            const today = new Date().toISOString().split("T")[0];

            // Check each rule and show a specific error message
            let errorMessage = "";

            if (name.length < 3) {
                errorMessage = "Please enter your full name (at least 3 characters).";
            } else if (!emailPattern.test(email)) {
                errorMessage = "Please enter a valid email address (e.g. name@example.com).";
            } else if (!phonePattern.test(phone)) {
                errorMessage = "Please enter a valid phone number (e.g. 0731098210 or +254731098210).";
            } else if (!service) {
                errorMessage = "Please select a healthcare service.";
            } else if (!date || date < today) {
                errorMessage = "Please choose today or a future appointment date.";
            }

            if (errorMessage) {
                confirmationBox.textContent = errorMessage;
                confirmationBox.style.display = "block";
                confirmationBox.style.marginTop = "15px";
                confirmationBox.style.padding = "15px";
                confirmationBox.style.backgroundColor = "#fdecea";
                confirmationBox.style.color = "#b71c1c";
                confirmationBox.style.borderLeft = "4px solid #b71c1c";
                confirmationBox.style.borderRadius = "8px";
                return;
            }

            // Save valid booking to localStorage
            const bookings = JSON.parse(localStorage.getItem("afyacareBookings") || "[]");
            bookings.push({ name, email, phone, service, date });
            localStorage.setItem("afyacareBookings", JSON.stringify(bookings));

            // Show success confirmation
            confirmationBox.textContent =
                `Thank you, ${name}! Your appointment request for ${service} on ${date} has been received. We will contact you at ${phone} or ${email}.`;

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
    // FAQ ACCORDION (SHOW / HIDE ANSWERS)
    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach(function (button) {
        button.addEventListener("click", function () {
            const faqItem = this.parentElement;
            const icon = this.querySelector("span");
            const isOpen = faqItem.classList.toggle("open");

            if (icon) {
                icon.textContent = isOpen ? "−" : "+";
            }
        });
    });

    // FILTER DOCTORS BY DEPARTMENT
    const departmentFilter = document.getElementById("departmentFilter");
    if (departmentFilter) {
        departmentFilter.addEventListener("change", function () {
            const selectedDept = this.value;
            const rows = document.querySelectorAll("#doctorsTableBody tr");

            rows.forEach(function (row) {
                const rowDept = row.getAttribute("data-department");
                row.style.display = (selectedDept === "all" || rowDept === selectedDept) ? "" : "none";
            });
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
});