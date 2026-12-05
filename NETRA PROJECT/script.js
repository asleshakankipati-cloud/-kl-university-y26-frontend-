
// Updates the dashboard clock
function updateClock() {

    // Find the clock element
    const clock = document.getElementById("clock");

    // Display current time
    if (clock) {
        clock.textContent =
            new Date().toLocaleTimeString();
    }
}

// Run the function immediately
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);
