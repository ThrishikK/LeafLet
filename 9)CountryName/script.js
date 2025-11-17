// Initialize map
const map = L.map("map").setView([20.5937, 78.9629], 3);

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

// Add click listener
map.on("click", async function (e) {
  const { lat, lng } = e.latlng;

  // Reverse geocoding API (Nominatim)
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    const country = data.address?.country || "Unknown location";

    // Add marker with popup showing country name
    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(
        `<b>${country}</b><br>Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`
      )
      .openPopup();
  } catch (error) {
    console.error("Error fetching country:", error);
  }
});
