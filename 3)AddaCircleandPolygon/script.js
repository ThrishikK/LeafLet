// 1️⃣ Initialize the map and set its view (latitude, longitude, zoom)
const map = L.map("map").setView([17.385, 78.4867], 13); // Hyderabad

// 2️⃣ Add OpenStreetMap tile layer
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
}).addTo(map);

// 3️⃣ Add a marker with popup
const marker = L.marker([17.385, 78.4867]).addTo(map);
marker.bindPopup("<b>Hello!</b><br>This is Hyderabad.").openPopup();

// 4️⃣ Add a Circle
const circle = L.circle([17.4, 78.48], {
  color: "red", // outline color
  fillColor: "#f03", // fill color
  fillOpacity: 0.5, // transparency of fill
  radius: 500, // in meters
}).addTo(map);

circle.bindPopup("I am a circle.");

// 5️⃣ Add a Polygon (triangle-shaped area)
const polygon = L.polygon([
  [17.385, 78.49],
  [17.39, 78.5],
  [17.38, 78.505],
]).addTo(map);

polygon.bindPopup("I am a polygon.");
