const express = require('express');

const app = express();

app.use(express.json());

const productos = [
    { id: 1, nombre: 'Producto A', precio: 100 },
    { id: 2, nombre: 'Producto B', precio: 200 },
    { id: 3, nombre: 'Producto C', precio: 300 },
    { id: 4, nombre: 'Producto D', precio: 400 },
    { id: 5, nombre: 'Producto E', precio: 500 },
    { id: 6, nombre: 'Producto F', precio: 600 },
    { id: 7, nombre: 'Producto G', precio: 700 },
    { id: 8, nombre: 'Producto H', precio: 800 },
    { id: 9, nombre: 'Producto I', precio: 900 },
    { id: 10, nombre: 'Producto J', precio: 1000 }
];

app.get('/api/v1/productos', (req, res) => {
    let resultado = [...productos];
    let mensaje;

    const { minPrecio, maxPrecio } = req.query;

    if (minPrecio) {
        resultado = resultado.filter(p => p.precio >= Number(minPrecio));
    } else{
        mensaje = "- No se ha proporcionado un valor mínimo de precio. Se mostrarán todos los productos.";
    }

    if (maxPrecio) {
        resultado = resultado.filter(p => p.precio <= Number(maxPrecio));
    }
     else{
        mensaje += "- No se ha proporcionado un valor máximo de precio. Se mostrarán todos los productos.";
    }

    res.json({ status: "success", 
        data: resultado, 
        mensaje,
        _links: {
    self: { href: "/api/v1/productos/1", method: "GET" },
    delete: { href: "/api/v1/productos/1", method: "DELETE" }
  } });
});


app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
    console.log('Ejemplo de uso: http://localhost:3000/api/v1/productos');
});
