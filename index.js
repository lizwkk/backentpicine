require('dotenv').config();
const path = require("path");

const express = require('express');

const apiRouter = require("./api/main");

//https://github.com/damianegreco/ctp-7mo-backend

const puerto = process.env.PUERTO;

const app = express();

app.use(express.json());  //importante

const dirArchivos = path.join(__dirname, "archivos");

app.use("/archivos", express.static(dirArchivos))

app.use("/api", apiRouter);


app.listen(puerto, function(error){
    if (error){
        console.error(error);
        process.exit(1);
    }
    console.log(`Escuchando en el puerto ${puerto}`);
})