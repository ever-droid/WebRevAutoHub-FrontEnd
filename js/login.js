const LOGIN_URL = "http://localhost:8080/api/customers/login";

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("email-input").value.trim();
        const password = document.getElementById("password-input").value;

        const loginData = {
            email: email,
            password: password
        };

        console.log(loginData);

        try {

            const response = await fetch(LOGIN_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(loginData)
            });

            if (response.ok) {

                localStorage.removeItem("latestEmergencyId");

                alert("Login successful!");

                window.location.href = "index.html";

            } else {

                const errorMessage = await response.text();

                console.error("Login failed:", errorMessage);

                alert("Invalid email or password.");
            }

        } catch (error) {

            console.error("Backend connection error:", error);

            alert("Could not connect to backend. Make sure Spring Boot is running.");
        }

    });

});