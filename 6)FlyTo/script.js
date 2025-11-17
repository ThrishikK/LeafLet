// 1️⃣ Initialize map centered on India
const map = L.map("map").setView([20.5937, 78.9629], 5);

// 2️⃣ Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// 3️⃣ City data
const cities = {
  Hyderabad: [17.385, 78.4867],
  Delhi: [28.6139, 77.209],
  Mumbai: [19.076, 72.8777],
  Chennai: [13.0827, 80.2707],
  Kolkata: [22.5726, 88.3639],
};

// 4️⃣ Add markers for each city
Object.entries(cities).forEach(([name, coords]) => {
  L.marker(coords).addTo(map).bindPopup(`<b>${name}</b>`);
});

// 5️⃣ Function to smoothly fly to a city
function goToCity(cityName) {
  const coords = cities[cityName];
  if (!coords) return;

  // Smooth fly animation with zoom
  map.flyTo(coords, 10, { duration: 10 });

  // Optional: open popup after animation
  setTimeout(() => {
    L.popup().setLatLng(coords).setContent(`<b>${cityName}</b>`).openOn(map);
  }, 2000); // match duration of animation
}
