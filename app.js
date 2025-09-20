const express = require('express');
const path = require('path');
const app = express();

// Carpeta pública (para CSS, imágenes, JS, etc.)
const publicFolderPath = path.resolve(__dirname, './public');
app.use(express.static(publicFolderPath));

// Puerto
app.listen(3000, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3000');
});

// Ruta raíz -> home.html
app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/index.html'));
});

// Ruta ada -> ada.html
app.get('/ada', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/lovelace.html'));
});

// Ruta babbage -> babbage.html
app.get('/babbage', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/babbage.html'));
});

// Ruta berners-lee -> babbage.html
app.get('/berners-lee', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/berners-lee.html'));
});

// Ruta clarke -> clarke.html
app.get('/clarke', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/clarke.html'));
});

// Ruta hamilton -> hamilton.html
app.get('/hamilton', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/hamilton.html'));
});

// Ruta hopper -> hopper.html
app.get('/hopper', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/hopper.html'));
});

// Ruta turing -> turing.html
app.get('/turing', (req, res) => {
    res.sendFile(path.resolve(__dirname, './pages/turing.html'));
});