// 1️⃣ Initialize the map
const map = L.map("map").setView([17.385, 78.4867], 13); // Hyderabad

// 2️⃣ Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// 3️⃣ Add a marker with popup
const marker = L.marker([17.385, 78.4867]).addTo(map);
marker.bindPopup("<b>Hello!</b><br>This is Hyderabad.").openPopup();

// 4️⃣ Add a circle
const circle = L.circle([17.4, 78.48], {
  color: "red",
  fillColor: "#f03",
  fillOpacity: 0.5,
  radius: 500,
}).addTo(map);
circle.bindPopup("I am a circle.");

// 5️⃣ Add a polygon
const polygon = L.polygon([
  [17.385, 78.49],
  [17.39, 78.5],
  [17.38, 78.505],
]).addTo(map);
polygon.bindPopup("I am a polygon.");

// 6️⃣ Add a click event on the map
map.on("click", function (e) {
  // e.latlng gives latitude and longitude of click
  console.log(e);
  alert(
    "You clicked the map at: " +
      e.latlng.lat.toFixed(5) +
      ", " +
      e.latlng.lng.toFixed(5)
  );
});
