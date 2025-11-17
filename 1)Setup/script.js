// Create the map and set initial view
const map = L.map("map").setView([17.385, 78.4867], 13); // [lat, lng], zoom

// Add OpenStreetMap tile layer
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);
