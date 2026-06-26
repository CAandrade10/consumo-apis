let mapa;

function obtenerUbicacion() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            mostrarPosicion,
            mostrarError
        );

    } else {

        alert("Tu navegador no soporta geolocalización");

    }
}

function mostrarPosicion(posicion) {

    const latitud = posicion.coords.latitude;
    const longitud = posicion.coords.longitude;

    // Crear mapa centrado en la ubicación
    mapa = L.map('map').setView(
        [latitud, longitud],
        16
    );

    // Cargar OpenStreetMap
    L.tileLayer(
        'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
            maxZoom: 19
        }
    ).addTo(mapa);

    // Crear marcador
    L.marker([latitud, longitud])
        .addTo(mapa)
        .bindPopup("¡Estás aquí!")
        .openPopup();
}

function mostrarError(error) {

    alert("No se pudo obtener la ubicación");

}