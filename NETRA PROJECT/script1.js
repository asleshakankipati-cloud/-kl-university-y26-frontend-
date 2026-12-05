
// NETRA KPI Dashboard

const roverData = {
    online: 6,
    total: 6,
    battery: 76,
    alerts: 0,
    distance: 13.6
};

// Display dashboard values
console.log("NETRA Dashboard Loaded");

console.log("Rovers Online: " +
    roverData.online + "/" + roverData.total);

console.log("Average Battery: " +
    roverData.battery + "%");

console.log("Open Alerts: " +
    roverData.alerts);

console.log("Distance Today: " +
    roverData.distance + " km");
