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