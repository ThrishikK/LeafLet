const map = L.map("map").setView([20, 0], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

let countryLayer; // To store highlighted country

// Function to load and show country boundary
async function highlightCountry(countryName) {
  try {
    const geoDataUrl =
      "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";
    const response = await fetch(geoDataUrl);
    const geoData = await response.json();
    console.log(geoData);
    // Find matching country
    const countryFeature = geoData.features.find(
      (f) => f.properties.name.toLowerCase() === countryName.toLowerCase()
    );

    // Remove existing highlight
    if (countryLayer) {
      map.removeLayer(countryLayer);
    }

    if (countryFeature) {
      // Add boundary layer
      countryLayer = L.geoJSON(countryFeature, {
        style: {
          color: "#4d56ac",
          weight: 3,
          fillColor: "#4d56ac",
          fillOpacity: 0.3,
        },
      }).addTo(map);

      // Zoom to country
      map.fitBounds(countryLayer.getBounds());
    } else {
      alert(`Country boundary not found for: ${countryName}`);
    }
  } catch (err) {
    console.error("Error loading country data:", err);
  }
}

// Map click event
map.on("click", async function (e) {
  const { lat, lng } = e.latlng;
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    const country = data.address?.country || "Unknown";

    // Marker + popup
    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(
        `<b>${country}</b><br>Lat: ${lat.toFixed(2)}, Lng: ${lng.toFixed(2)}`
      )
      .openPopup();

    // Highlight boundary
    if (country !== "Unknown") highlightCountry(country);
  } catch (err) {
    console.error("Error:", err);
  }
});
