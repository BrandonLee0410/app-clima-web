import { app, port } from './app.js';

app.listen(port, () => {
    console.log('=================================');
    console.log(`Servidor corriendo en el puerto ${port}`);
    console.log(`http://localhost:${port}`);
    console.log('=================================');
});
