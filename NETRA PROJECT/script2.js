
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

// Display rover information
function displayRovers(data) {
    roverData.innerHTML = "";

    data.forEach(rover => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}</td>
            <td>${rover.temperature}</td>
            <td>${rover.sonar}</td>
            <td>${rover.speed}</td>
        `;

        row.addEventListener("click", () => {
            alert(
                "Rover ID: " + rover.id +
                "\nZone: " + rover.zone +
                "\nBattery: " + rover.battery +
                "\nTemperature: " + rover.temperature +
                "\nSonar Distance: " + rover.sonar
            );
        });

        roverData.appendChild(row);
    });

    emptyMessage.style.display =
        data.length === 0 ? "block" : "none";
}

// Search rover by ID or zone
searchInput.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filteredRovers = rovers.filter(rover =>
        rover.id.toLowerCase().includes(searchValue) ||
        rover.zone.toLowerCase().includes(searchValue)
    );

    displayRovers(filteredRovers);
});

// Initial display
displayRovers(rovers);
