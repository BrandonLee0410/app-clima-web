import Busquedas from '../models/Busquedas.js';

const busquedas = new Busquedas();

const paginaInicio = (req, res) => {
    res.render('index', {
        titulo: 'App del Clima - Inicio',
        nombrePagina: 'Inicio'
    });
};

const buscarClima = async (req, res) => {
    const { ciudad } = req.body;

    if (!ciudad || ciudad.trim() === '') {
        return res.render('index', {
            titulo: 'App del Clima - Inicio',
            nombrePagina: 'Inicio',
            mensaje: 'Por favor, ingresa una ciudad válida.'
        });
    }

    try {
        const resultados = await busquedas.ciudad(ciudad);

        if (resultados.length === 0) {
            return res.render('index', {
                titulo: 'App del Clima - Inicio',
                nombrePagina: 'Inicio',
                mensaje: `No se encontró la ciudad "${ciudad}"`
            });
        }

        const lugarSeleccionado = resultados[0];
        const { lat, lng, nombre } = lugarSeleccionado;

        const clima = await busquedas.climaLugar(lat, lng);

        if (!clima) {
            return res.render('index', {
                titulo: 'App del Clima - Inicio',
                nombrePagina: 'Inicio',
                mensaje: 'No se pudo obtener el clima para esa ciudad.'
            });
        }

        await busquedas.agregarHistorial(nombre);

        res.render('clima', {
            titulo: `Clima en ${nombre}`,
            nombrePagina: 'Resultado',
            nombre: nombre,
            temperatura: clima.temp,
            sensacion: clima.feels_like,
            humedad: clima.humidity,
            temp_min: clima.temp_min,
            temp_max: clima.temp_max,
            desc: clima.desc,
            icono: clima.icono
        });

    } catch (error) {
        console.error('Error en buscarClima:', error);
        res.render('index', {
            titulo: 'App del Clima - Inicio',
            nombrePagina: 'Inicio',
            mensaje: 'Ocurrió un error inesperado. Intenta de nuevo.'
        });
    }
};

const verHistorial = (req, res) => {
    res.render('historial', {
        titulo: 'App del Clima - Historial',
        nombrePagina: 'Historial',
        historial: busquedas.historial
    });
};

const buscarClimaPorNombre = async (req, res) => {
    const { ciudad } = req.params;

    if (!ciudad) {
        return res.redirect('/historial');
    }

    req.body = { ciudad };
    await buscarClima(req, res);
};

export {
    paginaInicio,
    buscarClima,
    verHistorial,
    buscarClimaPorNombre
};
