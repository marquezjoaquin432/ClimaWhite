
const boton = document.getElementById("buscar");
const campoCiudad = document.getElementById("ciudad");

async function buscarClima() {
    const ciudad = campoCiudad.value.trim();

    if (ciudad === "") {
        alert("Por favor, escribí una ciudad.");
        return;
    }

    try {
        document.getElementById("descripcion").textContent =
            "Buscando clima...";

        // BUSCAR LA CIUDAD
        const respuestaCiudad = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ciudad)}&count=1&language=es&format=json`
        );

        const datosCiudad = await respuestaCiudad.json();

        if (!datosCiudad.results || datosCiudad.results.length === 0) {
            throw new Error("No encontramos esa ciudad.");
        }

        const lugar = datosCiudad.results[0];

        // CONSULTAR EL CLIMA
        const respuestaClima = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lugar.latitude}&longitude=${lugar.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
        );

        const datosClima = await respuestaClima.json();
        const clima = datosClima.current;

        // DESCRIPCIÓN DEL CLIMA
        const estados = {
            0: "Despejado ☀️",
            1: "Mayormente despejado 🌤️",
            2: "Parcialmente nublado ⛅",
            3: "Nublado ☁️",
            45: "Niebla 🌫️",
            48: "Niebla con escarcha 🌫️",
            51: "Llovizna ligera 🌦️",
            53: "Llovizna moderada 🌦️",
            55: "Llovizna intensa 🌧️",
            61: "Lluvia ligera 🌧️",
            63: "Lluvia moderada 🌧️",
            65: "Lluvia intensa 🌧️",
            71: "Nieve ligera ❄️",
            73: "Nieve moderada ❄️",
            75: "Nieve intensa ❄️",
            80: "Chaparrones ligeros 🌦️",
            81: "Chaparrones moderados 🌧️",
            82: "Chaparrones fuertes ⛈️",
            95: "Tormenta eléctrica ⛈️",
            96: "Tormenta con granizo ⛈️",
            99: "Tormenta fuerte con granizo ⛈️"
        };

        // MOSTRAR RESULTADOS
        document.getElementById("nombre-ciudad").textContent =
            lugar.name + ", " + (lugar.country || "");

        document.getElementById("temperatura").textContent =
            Math.round(clima.temperature_2m) + "°C";

        document.getElementById("descripcion").textContent =
            estados[clima.weather_code] || "Estado del clima no disponible";

        document.getElementById("humedad").textContent =
            clima.relative_humidity_2m + "%";

        document.getElementById("viento").textContent =
            clima.wind_speed_10m + " km/h";

    } catch (error) {
        document.getElementById("descripcion").textContent =
            error.message || "No se pudo obtener el clima.";
    }
}

// BOTÓN BUSCAR
boton.addEventListener("click", buscarClima);

// BUSCAR TAMBIÉN AL PRESIONAR ENTER
campoCiudad.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        buscarClima();
    }
});
