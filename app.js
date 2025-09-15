const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

const personas = [
    { id: 1, identificacion: '123456', nombre: 'Pepito Perez', telefono: '3111234567', correo: 'pepito@mail.com', fechaNacimiento: '1998-05-10', sexo: 'F' },
    { id: 2, identificacion: '654321', nombre: 'Juanito Perez', telefono: '3109876543', correo: 'jp@mail.com', fechaNacimiento: '1985-08-20', sexo: 'M' },
    { id: 3, identificacion: '111111', nombre: 'Pedro Navaja', telefono: '3131111111', correo: 'marta@mail.com', fechaNacimiento: '1992-07-15', sexo: 'F' },
    { id: 4, identificacion: '222222', nombre: 'Andrea Mejía', telefono: '3122222222', correo: 'carlos@mail.com', fechaNacimiento: '1988-01-05', sexo: 'M' },
    { id: 5, identificacion: '333333', nombre: 'Lucia Torres', telefono: '3143333333', correo: 'luci@mail.com', fechaNacimiento: '1995-12-12', sexo: 'F' },
    { id: 6, identificacion: '444444', nombre: 'Jorge Herrera', telefono: '3154444444', correo: 'jorge@mail.com', fechaNacimiento: '1988-09-09', sexo: 'M' },
    { id: 7, identificacion: '555555', nombre: 'Diomedes Diaz', telefono: '3165555555', correo: 'cacique@mail.com', fechaNacimiento: '1991-11-30', sexo: 'M' },
    { id: 8, identificacion: '666666', nombre: 'Poncho Zuleta', telefono: '3176666666', correo: 'poncho@mail.com', fechaNacimiento: '1979-03-17', sexo: 'M' },
    { id: 9, identificacion: '777777', nombre: 'Diana López', telefono: '3187777777', correo: 'diana@mail.com', fechaNacimiento: '1993-06-22', sexo: 'F' },
    { id: 10, identificacion: '888888', nombre: 'Ricardo Silva', telefono: '3198888888', correo: 'ricardo@mail.com', fechaNacimiento: '1987-10-25', sexo: 'M' }
];

app.get('/personas', (req, res) => {
    const dato = req.query.dato?.toLowerCase() || '';
    const resultado = personas.filter(p =>
        p.identificacion.includes(dato) || p.nombre.toLowerCase().includes(dato)
    );
    res.json(resultado);
});

app.listen(5000, () => {
    console.log('API ejecutándose en http://localhost:5000');
});

