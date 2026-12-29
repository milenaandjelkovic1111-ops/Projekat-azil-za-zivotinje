const map = L.map('map').setView([42.89775686738239, 20.865769640743057], 7);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);
const marker = L.marker([42.89775686738239, 20.865769640743057]).addTo(map);
marker.bindPopup("<b>Здраво!</b><br>Овде се ми налазимо.").openPopup();
