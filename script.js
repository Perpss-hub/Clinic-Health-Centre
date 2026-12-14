document.addEventListener("DOMContentLoaded", function () {

    // 1. SHOW / HIDE EXTRA PAYMENT DETAILS (M-PESA & SHA)
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    const mpesaDetails = document.getElementById("mpesaDetails");
    const shaDetails = document.getElementById("shaDetails");
    const mpesaPhoneInput = document.getElementById("mpesaPhone");
    const insuranceInput = document.getElementById("insuranceNumber");

    paymentRadios.forEach(function (radio) {
        radio.addEventListener("change", function () {
            if (mpesaDetails) {
                mpesaDetails.hidden = this.value !== "M-Pesa";
            }
            if (shaDetails) {
                shaDetails.hidden = this.value !== "SHA";
            }
            if (this.value !== "M-Pesa" && mpesaPhoneInput) {
                mpesaPhoneInput.value = "";
            }
            if (this.value !== "SHA" && insuranceInput) {
                insuranceInput.value = "";
            }
        });
    });

    // 2. DOCTOR AVAILABILITY SCHEDULE & AUTO-MATCH
    const doctorSchedules = {
        "Dr. Samuel Mwangi": {
            service: "General Consultation",
            days: [1, 3, 5],
            daysText: "Monday, Wednesday, and Friday"
        },
        "Mr. Peter Njoroge": {
            service: "Laboratory Services",
            days: [1, 2, 3, 4, 5, 6],
            daysText: "Monday to Saturday"
        },
        "Dr. Grace Wanjiku": {
            service: "Maternal Healthcare",
            days: [2, 4, 6],
            daysText: "Tuesday, Thursday, and Saturday"
        },
        "Dr. Faith Kamau": {
            service: "Child Healthcare",
            days: [1, 2, 3, 4, 5, 6],
            daysText: "Monday to Saturday"
        },
        "Nurse Esther Muthoni": {
            service: "Family Planning",
            days: [1, 3, 5],
            daysText: "Monday, Wednesday, and Friday"
        },
        "Dr. David Kiprop": {
            service: "Pharmacy Services",
            days: [1, 2, 3, 4, 5, 6],
            daysText: "Monday to Saturday"
        },
        "Dr. Mercy Nyambura": {
            service: "Health Screening",
            days: [2, 4, 5],
            daysText: "Tuesday, Thursday, and Friday"
        },
        "Mr. Kevin Mutua": {
            service: "Ambulance Services",
            days: [0, 1, 2, 3, 4, 5, 6],
            daysText: "Monday to Sunday (24/7)"
        },
        "Dr. Brian Ochieng": {
            service: "Emergency Services",
            days: [1, 2, 3, 4, 5, 6],
            daysText: "Monday to Saturday"
        }
    };

    const serviceSelect = document.getElementById("service");
    const doctorSelect = document.getElementById("doctor");

    if (serviceSelect && doctorSelect) {
        serviceSelect.addEventListener("change", function () {
            const chosenService = this.value;
            if (chosenService === "Immunization") {
                doctorSelect.value = "Dr. Faith Kamau";
                return;
            }
            for (const [docName, info] of Object.entries(doctorSchedules)) {
                if (info.service === chosenService) {
                    doctorSelect.value = docName;
                    break;
                }
            }
        });
    }

    // 3. APPOINTMENT FORM SUBMISSION
    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {
        appointmentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim().replace(/\s+/g, "");
            const service = serviceSelect.value;
            const doctor = doctorSelect.value;
            const date = document.getElementById("date").value;
            const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
            const paymentMethod = selectedPayment ? selectedPayment.value : "";
            const mpesaPhone = mpesaPhoneInput ? mpesaPhoneInput.value.trim().replace(/\s+/g, "") : "";
            const insuranceNumber = insuranceInput ? insuranceInput.value.trim() : "";
            const confirmationBox = document.getElementById("bookingConfirmation");

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            const phonePattern = /^(?:\+254|254|0)(?:7|1)\d{8}$/;
            const today = new Date().toISOString().split("T")[0];

            let errorMessage = "";

            if (name.length < 3) {
                errorMessage = "Please enter your full name (at least 3 characters).";
            } else if (!emailPattern.test(email)) {
                errorMessage = "Please enter a valid email address (e.g. name@example.com).";
            } else if (!phonePattern.test(phone)) {
                errorMessage = "Please enter a valid phone number (e.g. 0731098210 or +254731098210).";
            } else if (!service) {
                errorMessage = "Please select a healthcare service.";
            } else if (!doctor) {
                errorMessage = "Please select a doctor or specialist.";
            } else if (!date || date < today) {
                errorMessage = "Please choose today or a future appointment date.";
            } else if (!paymentMethod) {
                errorMessage = "Please select a payment method (M-Pesa, SHA, Cash, or Bank Card).";
            } else if (paymentMethod === "M-Pesa" && !phonePattern.test(mpesaPhone)) {
                errorMessage = "Please enter a valid M-Pesa phone number (e.g. 07XXXXXXXX).";
            } else if (paymentMethod === "SHA" && insuranceNumber.length < 4) {
                errorMessage = "Please enter your SHA / Insurance membership number.";
            } else {
                const selectedDay = new Date(date + "T00:00:00").getDay();
                const schedule = doctorSchedules[doctor];

                if (schedule && !schedule.days.includes(selectedDay)) {
                    errorMessage = `Sorry, ${doctor} is not available on this date. Please choose another date (${doctor} is available on ${schedule.daysText}).`;
                }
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

            let paymentSummary = paymentMethod;
            if (paymentMethod === "M-Pesa") {
                paymentSummary = `M-Pesa (${mpesaPhone})`;
            } else if (paymentMethod === "SHA") {
                paymentSummary = `SHA / Insurance (No: ${insuranceNumber})`;
            }

            // Save to localStorage
            const bookings = JSON.parse(localStorage.getItem("afyacareBookings") || "[]");
            bookings.push({
                name,
                email,
                phone,
                service,
                doctor,
                date,
                paymentMethod,
                mpesaPhone: paymentMethod === "M-Pesa" ? mpesaPhone : "",
                insuranceNumber: paymentMethod === "SHA" ? insuranceNumber : ""
            });
            localStorage.setItem("afyacareBookings", JSON.stringify(bookings));

            // Show confirmation
            confirmationBox.textContent =
                `Thank you, ${name}! Your appointment request for ${service} with ${doctor} on ${date} (Payment: ${paymentSummary}) has been received. We will contact you at ${phone} or ${email}.`;

            confirmationBox.style.display = "block";
            confirmationBox.style.marginTop = "15px";
            confirmationBox.style.padding = "15px";
            confirmationBox.style.backgroundColor = "#e8f7f7";
            confirmationBox.style.color = "#055c63";
            confirmationBox.style.borderLeft = "4px solid #087f8c";
            confirmationBox.style.borderRadius = "8px";

            appointmentForm.reset();
            if (mpesaDetails) mpesaDetails.hidden = true;
            if (shaDetails) shaDetails.hidden = true;
        });
    }

    // 4. FAQ ACCORDION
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

    // 5. FILTER DOCTORS BY DEPARTMENT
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

    // 6. CHATBOT
    const chatButton = document.getElementById("chatButton");
    const closeChat = document.getElementById("closeChat");
    const chatWindow = document.getElementById("chatWindow");
    const sendButton = document.getElementById("sendMessage");
    const userInput = document.getElementById("userMessage");
    const chatMessages = document.getElementById("chatMessages");

    if (chatButton) {
        chatButton.addEventListener("click", function () {
            chatWindow.style.display = "block";
        });
    }

    if (closeChat) {
        closeChat.addEventListener("click", function () {
            chatWindow.style.display = "none";
        });
    }

    function sendChatMessage() {
        const userText = userInput.value.trim();
        if (userText === "") return;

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

    if (userInput) {
        userInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                sendChatMessage();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && chatWindow) {
            chatWindow.style.display = "none";
        }
    });

    console.log("Afyacare Clinic website JavaScript is working!");
});