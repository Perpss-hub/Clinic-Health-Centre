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