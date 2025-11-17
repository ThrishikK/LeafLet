// Initialize the map
const map = L.map("map").setView([20, 77], 4); // Center on India

// Add tile layer
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
}).addTo(map);

// Function to log map bounds
function showBounds() {
  const bounds = map.getBounds();
  console.log("Map Bounds:", bounds);

  alert(
    `Visible Area:\n\nSouthWest: ${bounds.getSouthWest()}\nNorthEast: ${bounds.getNorthEast()}`
  );
}

// Show bounds when button clicked or when map is moved
map.on("click", showBounds);
