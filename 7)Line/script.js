// Initialize map
const map = L.map("map").setView([20.5937, 78.9629], 5); // Centered on India

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

// Define two points: Delhi and Mumbai
const delhi = [28.6139, 77.209];
const mumbai = [19.076, 72.8777];

// Add markers
L.marker(delhi).addTo(map).bindPopup("📍 Delhi").openPopup();
L.marker(mumbai).addTo(map).bindPopup("📍 Mumbai");

// Draw line (polyline) between the points
const line = L.polyline([delhi, mumbai], {
  color: "blue",
  weight: 4, // line thickness
  opacity: 0.7,
  dashArray: "10,10", // optional dashed line
}).addTo(map);

// Adjust the map view to fit the line
map.fitBounds(line.getBounds());
