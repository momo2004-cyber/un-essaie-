// Menu mobile
function toggleMenu() {
    document.getElementById('nav-menu').classList.toggle('active');
}

// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Carte Leaflet
const map = L.map('map').setView([36.595, 2.852], 13); // Koléa

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Marqueur animé Koléa
const kolMarker = L.circleMarker([36.595, 2.852], {
    radius: 12,
    color: '#32CD32',
    fillColor: '#32CD32',
    fillOpacity: 0.7
}).addTo(map).bindPopup("📍 Koléa");

// Trajets populaires
const trajets = [
    {from: [36.595, 2.852], to: [36.603, 2.858], name: "Koléa ➜ ESC", type: "Bus"},
    {from: [36.595, 2.852], to: [36.590, 2.840], name: "Koléa ➜ Alger Centre", type: "Bus"},
    {from: [36.595, 2.852], to: [36.600, 2.860], name: "Koléa ➜ Bou Ismail", type: "Taxi Collectif"},
    {from: [36.595, 2.852], to: [36.598, 2.850], name: "Centre ➜ Cité Universitaire", type: "À Pied"},
];

// Ajouter lignes et marqueurs
trajets.forEach(trajet => {
    const polyline = L.polyline([trajet.from, trajet.to], {
        color: '#32CD32',
        weight: 5,
        opacity: 0.7,
        dashArray: '10, 10'
    }).addTo(map);
    
    L.marker(trajet.to).addTo(map)
        .bindPopup(`🚍 ${trajet.name} (${trajet.type})`);
});

