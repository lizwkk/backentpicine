require('dotenv').config();
const path = require("path");
const express = require('express');
const apiRouter = require("./api/main/main");
const puerto = process.env.PUERTO;
const app = express();

app.use(express.json());

const dirArchivos = path.join(__dirname, "archivos");

// acceder a las imágenes desde navegador
app.use("/archivos", express.static(dirArchivos));

app.get('/', (req, res) => {
    res.send("API FUNCIONANDO");
});

// Conecta todas las rutas dentro de /api
app.use("/api", apiRouter);

app.listen(puerto, function(error){
    if (error){
        console.error(error);
        process.exit(1);
    }
    console.log(`Servidor corriendo en http://localhost:${puerto}`);
});