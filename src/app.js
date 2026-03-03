import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { engine } from 'express-handlebars';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/parciales')
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.resolve(__dirname, '../public')));
app.use(express.urlencoded({ extended: true }));

import { paginaInicio, buscarClima, verHistorial, buscarClimaPorNombre } from './controllers/climaController.js';

// Rutas
app.get('/', paginaInicio);
app.post('/clima', buscarClima);
app.get('/historial', verHistorial);
app.get('/clima/:ciudad', buscarClimaPorNombre);

app.use((req, res) => {
    res.status(404).render('index', {
        titulo: 'App del Clima - 404',
        nombrePagina: 'Error',
        mensaje: 'Página no encontrada.'
    });
});

export { app, port };