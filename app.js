const express = require("express"); //Iniciar servidor en NodeJS

const app = express(); // Asegurarse de encender servidor en la app

const path = require("path");

const mysql = require("mysql");

const dotenv = require("dotenv");

const session = require("express-session");

const publicDirectory = path.join(__dirname, './public');

// Archivo de credenciales de administración para base de datos
dotenv.config({path : "./.env"});

// Uso de vistas
app.set('view engine', 'hbs');

// Decirle a node que use los recursos estáticos
app.use(express.static(publicDirectory));

// Obtiene la información subida en el formulario.
// El atributo extended:False permite manipular los datos, por defecto vienen codificados
app.use(express.urlencoded({extended:false}));

// Permite a la app usar archivos JSON
app.use(express.json());

// Decirle a node que usaremos nuestro enrutador para la navegación
// cada que en nuestra página se redireccione o use un "/"
app.use('/', require('./routes/pages'));

// Creamos una sesión para guardar datos y pasarlos entre páginas
app.use(session({
    secret: process.env.SECRET_SESSION, // Clave secreta para firmar la cookie de sesión (IMPORTANTE)
    resave: false,                      // No guardar la sesión en el servidor si no ha sido modificada
    saveUninitialized: true,            // No guardar la sesión si es nueva y no ha sido modificada
    cookie: {
        secure: false,                  // true -> Solo conexiones HTTPS (Seguras). Ya que estamos en localhost no hay conexión segura
        maxAge: 60*60*1000,             // Duración de la sesión en mili segundos (1h en este caso)
        httpOnly: false
    }
}));

app.use('/auth', require('./routes/auth'));

app.get("/homepage", (req, res) => {

    // Iniciar el archivo login en las vistas
    res.render('homepage');
});

app.listen(5000, () =>{
    console.log("Servidor Iniciado en el puerto 5000");
});