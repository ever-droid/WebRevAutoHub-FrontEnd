const REGISTER_URL = "http://localhost:8080/api/customers/register";

document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.getElementById("registerForm");

    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const fullName = document.getElementById("firstname-input").value.trim();
        const email = document.getElementById("email-input").value.trim();
        const phoneNumber = document.getElementById("phoneNumber-input").value.trim();
        const password = document.getElementById("password-input").value;
        const repeatPassword = document.getElementById("repeat-passwordinput").value;

        // Check passwords match
        if (password !== repeatPassword) {
            alert("Passwords do not match");
            return;
        }

        // Object sent to backend
        const customerData = {
            fullName: fullName,
            email: email,
            phoneNumber: phoneNumber,
            password: password
        };

        console.log(customerData);

        try {

            const response = await fetch(REGISTER_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(customerData)
            });

            if (response.ok) {

                alert("Registration successful!");

                // Redirect to login page
                window.location.href = "login.html";

            } else {

                const errorMessage = await response.text();

                console.error("Registration failed:", errorMessage);

                alert("Registration failed. Please try again.");
            }

        } catch (error) {

            console.error("Backend connection error:", error);

            alert("Could not connect to backend. Make sure Spring Boot is running.");
        }

    });

});