import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const HISTORIAL_PATH = path.join(__dirname, 'historial.json');

class Busquedas {
    historial = [];
    
    constructor() {
        this.leerHistorialDeBD();
    }

    get paramsMapbox() {
        return {
            'access_token': process.env.MAPBOX_TOKEN,
            'limit': 5,
            'language': 'es'
        };
    }

    get paramsOpenWeather() {
        return {
            'appid': process.env.OPENWEATHER_KEY,
            'units': 'metric',
            'lang': 'es'
        };
    }

    async ciudad(lugar = '') {
        try {
            const instance = axios.create({
                baseURL: `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(lugar)}.json`,
                params: this.paramsMapbox
            });

            const resp = await instance.get();
            
            return resp.data.features.map(lugar => ({
                id: lugar.id,
                nombre: lugar.place_name,
                lng: lugar.center[0],
                lat: lugar.center[1]
            }));

        } catch (error) {
            console.log('Error al buscar ciudad en Mapbox:', error.message);
            return [];
        }
    }

    async climaLugar(lat, lon) {
        try {
            const instance = axios.create({
                baseURL: `https://api.openweathermap.org/data/2.5/weather`,
                params: { 
                    ...this.paramsOpenWeather, 
                    lat, 
                    lon 
                }
            });

            const resp = await instance.get();
            const { weather, main } = resp.data;

            return {
                desc: weather[0].description,
                icono: weather[0].icon,
                temp: Math.round(main.temp),
                feels_like: Math.round(main.feels_like),
                temp_min: Math.round(main.temp_min),
                temp_max: Math.round(main.temp_max),
                humidity: main.humidity
            };

        } catch (error) {
            console.log('Error al obtener clima de OpenWeather:', error.message);
            return null;
        }
    }

    async agregarHistorial(lugar) {
        const lugarLower = lugar.toLowerCase();
        
        if (this.historial.includes(lugarLower)) {
            return;
        }
        
        this.historial.unshift(lugarLower);
        
        if (this.historial.length > 5) {
            this.historial = this.historial.slice(0, 5);
        }
        
        await this.guardarHistorialBD();
    }

    async guardarHistorialBD() {
        try {
            const payload = {
                historial: this.historial
            };
            await fs.writeFile(HISTORIAL_PATH, JSON.stringify(payload, null, 2));
        } catch (error) {
            console.log('Error al guardar el historial:', error.message);
        }
    }

    async leerHistorialDeBD() {
        try {
            const data = await fs.readFile(HISTORIAL_PATH, { encoding: 'utf-8' });
            const parsedData = JSON.parse(data);
            this.historial = parsedData.historial || [];
        } catch (error) {
            this.historial = [];
        }
    }
}

export default Busquedas;