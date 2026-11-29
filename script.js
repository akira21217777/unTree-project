// координаты Узбекистана
const uzbekistan = [
    [37.0, 55.9], // широта, долгота
    [45.6, 73.2]
];

// ограничение карты 
const map = L.map('map', {
    // ограничение карты / авто настр Leaflet
    maxBounds: uzbekistan,
    // ограничен перемещение границы
    maxBoundsViscosity: 1.0,
    // ограничен отдаление карты
    minZoom: 6,
    maxZoom: 18 
    // координаты центра карты / 6 - маштаб приближения
});map.setView([41.3, 64.6], 6); 

// загрузка изображений карты с OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map); 


