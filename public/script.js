// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {


    // --------------- SLIDER FUNCTIONALITY

    // Elementos del slider
    const screens = document.querySelectorAll('.screen');
    const indicators = document.querySelectorAll('.indicator');
    const btnAnterior = document.querySelector('.main-slider .anterior');
    const btnSiguiente = document.querySelector('.main-slider .siguiente');
    const playPauseButton = document.querySelector('.play-pause-button');

    // Variables de control
    let currentSlide = 0;
    let isPlaying = false;
    let slideInterval;
    const intervalTime = 5000; // Tiempo entre slides en modo automático (5 segundos)

    // Inicializar el slider
    initSlider();

    function initSlider() {
        // Ocultar todos los slides excepto el primero
        screens.forEach((screen, index) => {
            if (index !== 0) {
                screen.style.display = 'none';
            } else {
                screen.style.display = 'flex';
            }
        });

        // Agregar eventos a los botones
        btnAnterior.addEventListener('click', prevSlide);
        btnSiguiente.addEventListener('click', nextSlide);

        // Agregar eventos a los indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                goToSlide(index);
            });
        });

        // Evento para el botón play/pause
        playPauseButton.addEventListener('click', toggleAutoPlay);

        playPauseButton.click();
    }

    // Función para ir al slide anterior
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // Función para ir al siguiente slide
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // Función para ir a un slide específico
    function goToSlide(slideIndex) {
        // Manejar el índice circular (volver al principio o al final)
        if (slideIndex < 0) {
            slideIndex = screens.length - 1;
        } else if (slideIndex >= screens.length) {
            slideIndex = 0;
        }

        // Ocultar el slide actual
        screens[currentSlide].style.display = 'none';
        indicators[currentSlide].removeAttribute('id');

        // Mostrar el nuevo slide
        screens[slideIndex].style.display = 'flex';
        indicators[slideIndex].id = 'active';

        // Actualizar el índice actual
        currentSlide = slideIndex;
    }

    // Función para alternar la reproducción automática
    function toggleAutoPlay() {
        isPlaying = !isPlaying;
        const imagen = this.firstElementChild;
        if (isPlaying) {
            // Cambiar la imagen a "pausa"
            imagen.src = '/img/icons/pause-button.png';
            // Iniciar la reproducción automática
            slideInterval = setInterval(nextSlide, intervalTime);
        } else {
            // Cambiar la imagen a "play"
            imagen.src = '/img/icons/play-button.png';
            // Detener la reproducción automática
            clearInterval(slideInterval);
        }
    }

    // -------------- FLOATING BUTTON ACCESIBILITY FUNCTIONALITY

    const accesibilityButton = document.querySelector('.floating-button.accesibility');
    const accesibilityScreen = document.querySelector('.floating-button.accesibility-screen');
    const closeButton = document.querySelector('.floating-button.accesibility-screen .content .close-button');

    accesibilityButton.addEventListener('click', toggleAccesibilityScreen);
    closeButton.addEventListener('click', toggleAccesibilityScreen);

    function toggleAccesibilityScreen() {
        console.log("Click oprimido");
        if (!accesibilityScreen.classList.contains("active")) {
            accesibilityScreen.classList.add("active");
            accesibilityButton.style.display = 'none';
        } else {
            accesibilityScreen.classList.remove("active");
            accesibilityButton.style.display = 'flex';
        }
    }


    // ------- FOOTER COLUMNS BEHAVIOR
    const botones = document.querySelectorAll(".column-title");

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const columnaActual = boton.closest(".footer-column");
            const estaAbierta = columnaActual.classList.contains("open");

            // Cerrar todas las columnas
            document.querySelectorAll(".footer-column").forEach((columna) => {
                columna.classList.remove("open");
                columna.querySelector(".column-title").setAttribute("aria-expanded", "false");
            });

            // Si la columna que clicaste no estaba abierta, abrirla
            if (!estaAbierta) {
                columnaActual.classList.add("open");
                boton.setAttribute("aria-expanded", "true");
            }
        });
    });

});