const BASE_URL = "http://localhost:8080/api";

let mechanics = [];

document.addEventListener("DOMContentLoaded", () => {
    loadMechanics();
    loadEmergencyRequests();
});

async function loadMechanics() {
    try {
        const response = await fetch(`${BASE_URL}/mechanics`);

        if (!response.ok) {
            throw new Error("Failed to load mechanics");
        }

        mechanics = await response.json();

        displayMechanics(mechanics);
        updateMechanicCount(mechanics);

    } catch (error) {
        console.error("Mechanics error:", error);
        alert("Could not load mechanics.");
    }
}

async function loadEmergencyRequests() {
    try {
        const response = await fetch(`${BASE_URL}/emergency`);

        if (!response.ok) {
            throw new Error("Failed to load emergency requests");
        }

        const requests = await response.json();

        displayEmergencyRequests(requests);
        updateRequestCounts(requests);

    } catch (error) {
        console.error("Emergency request error:", error);
        alert("Could not load emergency requests.");
    }
}

function displayEmergencyRequests(requests) {
    const tableBody = document.getElementById("requestsTableBody");
    tableBody.innerHTML = "";

    requests.forEach((request) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${request.id}</td>
            <td>${request.customerName || "N/A"}</td>
            <td>${request.phoneNumber || "N/A"}</td>
            <td>${request.carModel || "N/A"}</td>
            <td>${request.problemDescription || "N/A"}</td>
            <td>
                Lat: ${request.latitude || "N/A"} <br>
                Lng: ${request.longitude || "N/A"}
            </td>
            <td class="${request.status === "ASSIGNED" ? "status-assigned" : "status-pending"}">
                ${request.status || "PENDING"}
            </td>
            <td>
                ${
                    request.status === "ASSIGNED"
                    ? `
                        <strong>${request.assignedMechanicName}</strong><br>
                        ${request.assignedMechanicPhone}<br>
                        ${request.assignedMechanicLocation}
                    `
                    : `
                        <select id="mechanic-select-${request.id}">
                            <option value="">Select mechanic</option>
                            ${getAvailableMechanicOptions()}
                        </select>

                        <button onclick="assignMechanic(${request.id})">
                            Assign
                        </button>
                    `
                }
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function displayMechanics(mechanicsList) {
    const tableBody = document.getElementById("mechanicsTableBody");
    tableBody.innerHTML = "";

    mechanicsList.forEach((mechanic) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${mechanic.id}</td>
            <td>${mechanic.fullName}</td>
            <td>${mechanic.phoneNumber}</td>
            <td>${mechanic.specialization}</td>
            <td>${mechanic.location}</td>
            <td>${mechanic.availabilityStatus}</td>
        `;

        tableBody.appendChild(row);
    });
}

function getAvailableMechanicOptions() {
    return mechanics
        .filter((mechanic) => mechanic.availabilityStatus === "AVAILABLE")
        .map((mechanic) => {
            return `
                <option value="${mechanic.id}">
                    ${mechanic.fullName} - ${mechanic.location} - ${mechanic.specialization}
                </option>
            `;
        })
        .join("");
}

async function assignMechanic(requestId) {
    const mechanicSelect = document.getElementById(`mechanic-select-${requestId}`);
    const mechanicId = mechanicSelect.value;

    if (!mechanicId) {
        alert("Please select a mechanic.");
        return;
    }

    const assignmentData = {
        mechanicId: Number(mechanicId)
    };

    try {
        const response = await fetch(`${BASE_URL}/emergency/${requestId}/assign`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(assignmentData)
        });

        if (response.ok) {
            alert("Mechanic assigned successfully!");

            await loadMechanics();
            await loadEmergencyRequests();

        } else {
            const errorText = await response.text();
            console.error("Assignment failed:", errorText);
            alert("Failed to assign mechanic.");
        }

    } catch (error) {
        console.error("Assignment error:", error);
        alert("Could not assign mechanic.");
    }
}

function updateRequestCounts(requests) {
    const pending = requests.filter((request) => request.status === "PENDING" || !request.status).length;
    const assigned = requests.filter((request) => request.status === "ASSIGNED").length;

    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("assignedCount").textContent = assigned;
}

function updateMechanicCount(mechanicsList) {
    const available = mechanicsList.filter((mechanic) => mechanic.availabilityStatus === "AVAILABLE").length;

    document.getElementById("availableMechanicsCount").textContent = available;
}