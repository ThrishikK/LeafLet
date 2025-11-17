// Initialize the map and set its view (latitude, longitude, zoom level)
const map = L.map("map").setView([17.385, 78.4867], 13); // Hyderabad, India

// Add the OpenStreetMap tile layer
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
}).addTo(map);

// Add a marker at the same location
const marker = L.marker([17.385, 78.4867]).addTo(map);

// Bind a popup to the marker
marker.bindPopup("<b>Hello!</b><br>This is Hyderabad.");

// Open the popup automatically
marker.openPopup();
