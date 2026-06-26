const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PUERTO = 5000;

app.use(cors());
app.use(express.json());

// Conexión limpia a tu MySQL Workbench usando tu contraseña guardada
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'antrax25', 
    database: 'sistema_empleados'
});

db.connect((error) => {
    if (error) {
        console.error('❌ Error al conectar a MySQL:', error.message);
        return;
    }
    console.log('🚀 Conectado con éxito a MySQL Server (sistema_empleados)');
});

// Ruta API que consultará tu archivo HTML
app.get('/api/empleados', (req, res) => {
    const query = 'SELECT * FROM empleados';
    db.query(query, (error, resultados) => {
        if (error) {
            return res.status(500).json({ error: 'Error al consultar la base de datos' });
        }
        res.json(resultados);
    });
});

app.listen(PUERTO, () => {
    console.log(`Servidor API corriendo en http://localhost:${PUERTO}`);
});