import dotenv from 'dotenv';
import axios from 'axios';
import fs from 'fs';

dotenv.config();

console.log('=== VERIFICANDO CLAVES DE API ===\n');
console.log('Archivo .env leído');
console.log('MAPBOX_TOKEN:', process.env.MAPBOX_TOKEN ? '✓ Configurado' : '✗ No configurado');
console.log('OPENWEATHER_KEY:', process.env.OPENWEATHER_KEY ? '✓ Configurado' : '✗ No configurado');
console.log('\n-----------------------------------\n');

async function verificarMapbox() {
    try {
        console.log('Probando Mapbox con ciudad "Puebla"...');
        const response = await axios.get('https://api.mapbox.com/geocoding/v5/mapbox.places/Puebla.json', {
            params: {
                access_token: process.env.MAPBOX_TOKEN,
                limit: 1,
                language: 'es'
            }
        });
        
        if (response.data.features && response.data.features.length > 0) {
            console.log('MAPBOX: Conexión exitosa');
            console.log('Ciudad encontrada:', response.data.features[0].place_name);
            console.log('Coordenadas:', response.data.features[0].center);
            return true;
        } else {
            console.log('MAPBOX: No se encontraron resultados');
            return false;
        }
    } catch (error) {
        console.log('MAPBOX: Error -', error.response?.data?.message || error.message);
        if (error.response) {
            console.log('   Código de error:', error.response.status);
        }
        return false;
    }
}

async function verificarOpenWeather() {
    try {
        console.log('\nProbando OpenWeather con ciudad "Puebla"...');
        const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
            params: {
                q: 'Puebla,MX',
                appid: process.env.OPENWEATHER_KEY,
                units: 'metric',
                lang: 'es'
            }
        });
        
        console.log('OPENWEATHER: Conexión exitosa');
        console.log('Temperatura:', response.data.main.temp, '°C');
        console.log('Clima:', response.data.weather[0].description);
        console.log('Humedad:', response.data.main.humidity, '%');
        return true;
    } catch (error) {
        console.log('OPENWEATHER: Error -', error.response?.data?.message || error.message);
        if (error.response) {
            console.log('   Código de error:', error.response.status);
        }
        return false;
    }
}

// Ejecutar pruebas
const mapboxOK = await verificarMapbox();
const weatherOK = await verificarOpenWeather();

console.log('\n=== RESUMEN FINAL ===');
if (mapboxOK && weatherOK) {
    console.log('AMBAS APIS FUNCIONAN CORRECTAMENTE');
    console.log('Ya puedes ejecutar npm run dev');
} else {
    console.log('Hay problemas con las APIs:');
    if (!mapboxOK) console.log('Mapbox no funciona');
    if (!weatherOK) console.log('OpenWeather no funciona');
}
