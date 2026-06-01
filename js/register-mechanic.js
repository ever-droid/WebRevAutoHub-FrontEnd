async function registerMechanic() {

    const mechanicData = {
        fullName: document.getElementById("fullName").value,
        phoneNumber: document.getElementById("phoneNumber").value,
        location: document.getElementById("location").value,
        specialization: document.getElementById("specialization").value,
        availabilityStatus: "AVAILABLE"
    };

    try {
        const response = await fetch(
            "http://localhost:8080/api/mechanics",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(mechanicData)
            }
        );

        if (response.ok) {
            alert("Mechanic registered successfully!");
            window.location.href = "admin.html";
        } else {
            alert("Failed to register mechanic.");
        }

    } catch (error) {
        console.error(error);
        alert("Failed to register mechanic.");
    }
}