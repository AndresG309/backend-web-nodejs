# Proyecto de desarrollo Backend web

Este proyecto se desarrolló como entrega final para la clase Desarrollo Web que vi como parte del pensum de Ingeniería Multimedia.
El proyecto consistía en crear un servidor web en NodeJS que se conectase a una base de datos MySQL en localhost, y esto acompañado por una réplica de diseño web frontend de la página de un banco (En mi caso, Banco Caja Social), copiando desde cero el diseño que tenían implementado a la fecha de realización, usando únicamente CSS puro: [Ver archivo CSS](./public/style.css)

Se utilizó la librería Express para manejar las peticiones HTTP.
Se utilizó el formato .hbs para construir interfaces dinámicas que pudieran leer datos pasados a través del flujo de información, para personalizar la experiencia del usuario (Renderizado del nombre del usuario que se loguea correctamente).