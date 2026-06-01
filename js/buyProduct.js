async function buyProduct(productName, amount) {

    // Ask user for Mpesa number
    const phoneNumber = prompt(
        "Enter Mpesa Number (2547XXXXXXXX):"
    );

    // Stop if no number entered
    if (!phoneNumber) {

        alert("Phone number is required.");
        return;
    }

    // Data sent to backend
    const paymentData = {
        phoneNumber: phoneNumber,
        amount: amount,
        productName: productName
    };

    try {

        // Send request to Spring Boot backend
        const response = await fetch(
            "http://localhost:8080/api/payments/stk-push",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(paymentData)
            }
        );

        // Convert response to JSON
        const result = await response.json();

        // Display backend response
        console.log(result);

        // Success message
        alert(
            "Confirmation received. We will notify you once your order is received."
        );

    } catch (error) {

        console.error(error);

        // Error message
        alert(
            "Payment request failed."
        );
    }
}