// 1️⃣ Initialize the map (centered on India)
const map = L.map("map").setView([20.5937, 78.9629], 5); // India

// 2️⃣ Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// 3️⃣ Array of multiple city locations
const locations = [
  { name: "Hyderabad", coords: [17.385, 78.4867] },
  { name: "Mumbai", coords: [19.076, 72.8777] },
  { name: "Delhi", coords: [28.6139, 77.209] },
  { name: "Chennai", coords: [13.0827, 80.2707] },
  { name: "Kolkata", coords: [22.5726, 88.3639] },
];

// 4️⃣ Loop through each location and add a marker
locations.forEach((city) => {
  L.marker(city.coords)
    .addTo(map)
    .bindPopup(
      `<b>${city.name}</b><br>Latitude: ${city.coords[0]}<br>Longitude: ${city.coords[1]}`
    );
});
