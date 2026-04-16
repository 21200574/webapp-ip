const ipEl = document.getElementById("ip");
const countryEl = document.getElementById("country");
const cityEl = document.getElementById("city");
const stateEl = document.getElementById("state");
const countryCodeEl = document.getElementById("countryCode");
const continentEl = document.getElementById("continent");
const capitalEl = document.getElementById("capital");
const latEl = document.getElementById("lat");
const lonEl = document.getElementById("lon");
const currencyEl = document.getElementById("currency");
const timezoneEl = document.getElementById("timezone");
const timeEl = document.getElementById("time");
const ispEl = document.getElementById("isp");
const flagEl = document.getElementById("flag");
const emojiEl = document.getElementById("emoji");


const button = document.getElementById("btn");

const API_KEY = "eef7139cbf884ed292e29314bf89308e";

// Obtener IP
async function obtenerIP() {
    const res = await fetch("https://api.ipify.org/?format=json");
    const data = await res.json();
    return data.ip;
}

// Obtener geolocalización
async function obtenerGeolocalizacion(ip) {
    const url = `https://api.ipgeolocation.io/v3/ipgeo?apiKey=${API_KEY}&ip=${ip}`;
    const res = await fetch(url);
    return await res.json();
}

// Mostrar datos
function mostrarDatos(data) {
    ipEl.textContent = data.ip;
    countryEl.textContent = data.location.country_name;
    cityEl.textContent = data.location.city;
    stateEl.textContent = data.location.state_prov;
    countryCodeEl.textContent = data.location.country_code2;
    continentEl.textContent = data.location.continent_name;
    capitalEl.textContent = data.location.country_capital;
    latEl.textContent = data.location.latitude;
    lonEl.textContent = data.location.longitude;
    currencyEl.textContent = `${data.currency.name} (${data.currency.code})`;
    timezoneEl.textContent = data.time_zone.name;
    timeEl.textContent = data.time_zone.current_time;
    flagEl.src = data.location.country_flag;
    emojiEl.textContent = data.location.country_emoji;
    
}

// Función principal
async function cargarDatos() {
    try {
        const ip = await obtenerIP();
        const geoData = await obtenerGeolocalizacion(ip);

        mostrarDatos(geoData);

        // Consola
        console.log("IP:", ip);
        console.log("Geolocalización completa:", geoData);

    } catch (error) {
        console.error("Error:", error);
    }
}

cargarDatos();
button.addEventListener("click", cargarDatos);