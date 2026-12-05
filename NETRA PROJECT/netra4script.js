
// =================================
// PART 2: LIVE DIGITAL CLOCK
// =================================

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("en-IN", {
            hour12: false
        });
}

updateClock();
setInterval(updateClock, 1000);


// =================================
// PART 3: KPI DASHBOARD DATA
// =================================

const dashboardData = {
    online: "6 / 6",
    battery: "76%",
    alerts: 0,
    distance: "13.6 km"
};

document.getElementById("onlineCount").textContent =
    dashboardData.online;

document.getElementById("batteryValue").textContent =
    dashboardData.battery;

document.getElementById("alertCount").textContent =
    dashboardData.alerts;

document.getElementById("distanceValue").textContent =
    dashboardData.distance;


// =================================
// PART 4: ROVER INFORMATION
// =================================

const rovers = [
    {
        id: "R001",
        zone: "Block A",
        status: "Online",
        battery: "85%",
        temperature: "32°C",
        sonar: "45 cm",
        speed: "2.5 m/s"
    },

    {
        id: "R002",
        zone: "Block B",
        status: "Online",
        battery: "76%",
        temperature: "30°C",
        sonar: "50 cm",
        speed: "2.0 m/s"
    },

    {
        id: "R003",
        zone: "Library",
        status: "Online",
        battery: "90%",
        temperature: "29°C",
        sonar: "40 cm",
        speed: "1.8 m/s"
    }
];

const roverData = document.getElementById("roverData");

const searchInput = document.getElementById("searchInput");

const emptyMessage = document.getElementById("emptyMessage");

const telemetryDetails =
    document.getElementById("telemetryDetails");


// Display rover information
function displayRovers(data) {

    roverData.innerHTML = "";

    emptyMessage.style.display =
        data.length === 0 ? "block" : "none";

    data.forEach(rover => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td class="status-online">${rover.status}</td>
            <td>${rover.battery}</td>
            <td>${rover.temperature}</td>
            <td>${rover.sonar}</td>
            <td>${rover.speed}</td>
        `;

        // Select rover to view telemetry
        row.addEventListener("click", function() {

            document.querySelectorAll("#roverData tr")
                .forEach(item => item.classList.remove("selected"));

            row.classList.add("selected");

            telemetryDetails.innerHTML = `
                <strong>Rover ID:</strong> ${rover.id}<br>
                <strong>Zone:</strong> ${rover.zone}<br>
                <strong>Status:</strong> ${rover.status}<br>
                <strong>Battery:</strong> ${rover.battery}<br>
                <strong>Temperature:</strong> ${rover.temperature}<br>
                <strong>Sonar Distance:</strong> ${rover.sonar}<br>
                <strong>Speed:</strong> ${rover.speed}
            `;

        });

        roverData.appendChild(row);

    });
}


// Search rover by ID or Zone
searchInput.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredRovers = rovers.filter(rover => {

        return rover.id.toLowerCase().includes(searchValue) ||
               rover.zone.toLowerCase().includes(searchValue);

    });

    displayRovers(filteredRovers);

    telemetryDetails.textContent =
        "Select a rover to see its sensor information.";

});


// Display all rover records initially
displayRovers(rovers);


// =================================
// PART 1: DISPATCH MISSION BUTTON
// =================================

document.getElementById("dispatch-open")
    .addEventListener("click", function() {

        const mission = prompt(
            "Enter the mission name:"
        );

        if (mission && mission.trim() !== "") {

            alert(
                "Mission created successfully!\nMission: " +
                mission
            );

        }

    });


// =================================
// PART 4: ALERT INFORMATION
// =================================

document.getElementById("alertMessage").textContent =
    dashboardData.alerts === 0
    ? "No active alerts. All systems operating normally."
    : "Attention required: Check rover alerts.";
