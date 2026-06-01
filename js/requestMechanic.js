function requestMechanic() {
    openEmergencyPopup();
}

function openEmergencyPopup() {
    document.getElementById("emergencyModal").style.display = "flex";
}

function closeEmergencyPopup() {
    document.getElementById("emergencyModal").style.display = "none";
}

async function submitEmergencyRequest() {

    const customerName =
        document.getElementById("customerName").value;

    const phoneNumber =
        document.getElementById("phoneNumber").value;

    const emergencyType =
        document.getElementById("emergencyType").value;

    const carDetails =
        document.getElementById("carDetails").value;

    const description =
        document.getElementById("description").value;

    // Validate fields
    if (
        !customerName ||
        !phoneNumber ||
        !emergencyType ||
        !carDetails ||
        !description
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            async (position) => {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                const emergencyData = {
                    customerName: customerName,
                    phoneNumber: phoneNumber,
                    carModel: carDetails,
                    problemDescription:
                        `${emergencyType} - ${description}`,
                    latitude: latitude,
                    longitude: longitude
                };

                try {

                    const response = await fetch(
                        "http://localhost:8080/api/emergency",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(emergencyData)
                        }
                    );

                    if (!response.ok) {
                        throw new Error(
                            "Failed to submit request"
                        );
                    }

                    const result =
                        await response.json();

                    // Save request ID
                    localStorage.setItem(
                        "latestEmergencyId",
                        result.id
                    );

                    alert(
                        "Emergency request submitted successfully!"
                    );

                    console.log(result);

                    closeEmergencyPopup();

                    updateNotificationBadge();

                } catch (error) {

                    console.error(error);

                    alert(
                        "Failed to send emergency request."
                    );
                }
            },

            () => {

                alert(
                    "Unable to retrieve your location."
                );
            }
        );

    } else {

        alert(
            "Geolocation is not supported by your browser."
        );
    }
}

async function updateNotificationBadge() {

    const badge =
        document.getElementById("notificationBadge");

    const emergencyId =
        localStorage.getItem("latestEmergencyId");

    if (!badge) {
        return;
    }

    if (!emergencyId) {
        badge.style.display = "none";
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/api/emergency/${emergencyId}`
        );

        if (!response.ok) {
            badge.style.display = "none";
            return;
        }

        const request =
            await response.json();

        if (request.status === "ASSIGNED") {
            badge.innerText = "1";
            badge.style.display = "flex";
        } else {
            badge.style.display = "none";
        }

    } catch (error) {
        console.error(error);
        badge.style.display = "none";
    }
}


async function checkMechanicStatus() {

    const emergencyId =
        localStorage.getItem("latestEmergencyId");

    if (!emergencyId) {
        alert("No emergency request found yet.");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/api/emergency/${emergencyId}`
        );

        if (!response.ok) {
            alert("Could not check request status.");
            return;
        }

        const request =
            await response.json();

        if (request.status === "ASSIGNED") {

            alert(
                `Mechanic found. Help is on the way!\n\n` +
                `Name: ${request.assignedMechanicName}\n` +
                `Phone: ${request.assignedMechanicPhone}\n` +
                `Location: ${request.assignedMechanicLocation}`
            );

            const badge =
                document.getElementById("notificationBadge");

            if (badge) {
                badge.style.display = "none";
            }

            localStorage.removeItem("latestEmergencyId");

        } else {

            alert(
                "Your request is still pending. Waiting for mechanic assignment."
            );
        }

    } catch (error) {
        console.error(error);
        alert("Could not connect to backend.");
    }
}


window.onload = function () {
    updateNotificationBadge();
};