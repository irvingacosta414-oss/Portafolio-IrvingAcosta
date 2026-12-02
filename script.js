/* =========================================
   MENÚ DE NAVEGACIÓN
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const menuPrincipal = document.getElementById("menu-principal");

if (menuToggle && menuPrincipal) {
    menuToggle.addEventListener("click", () => {
        const menuAbierto = menuPrincipal.classList.toggle("abierto");

        menuToggle.setAttribute("aria-expanded", menuAbierto);
        menuToggle.setAttribute(
            "aria-label",
            menuAbierto ? "Cerrar menú" : "Abrir menú"
        );
    });

    // Cerrar el menú al seleccionar una sección
    const enlacesMenu = menuPrincipal.querySelectorAll("a");

    enlacesMenu.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menuPrincipal.classList.remove("abierto");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        });
    });

    // Cerrar el menú al hacer clic fuera de él
    document.addEventListener("click", (evento) => {
        const clicDentroDelMenu = menuPrincipal.contains(evento.target);
        const clicEnBoton = menuToggle.contains(evento.target);

        if (!clicDentroDelMenu && !clicEnBoton) {
            menuPrincipal.classList.remove("abierto");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        }
    });
}


/* =========================================
   CARRUSEL DE IMÁGENES
========================================= */

const carruselPista = document.querySelector(".carrusel-pista");
const diapositivas = document.querySelectorAll(".carrusel-slide");
const botonAnterior = document.querySelector(".carrusel-anterior");
const botonSiguiente = document.querySelector(".carrusel-siguiente");
const indicadores = document.querySelectorAll(".indicador");

let diapositivaActual = 0;

function mostrarDiapositiva(indice) {
    if (!carruselPista || diapositivas.length === 0) return;

    // Mantener el índice dentro de los límites
    if (indice < 0) {
        diapositivaActual = diapositivas.length - 1;
    } else if (indice >= diapositivas.length) {
        diapositivaActual = 0;
    } else {
        diapositivaActual = indice;
    }

    // Mover el carrusel
    carruselPista.style.transform =
        `translateX(-${diapositivaActual * 100}%)`;

    // Actualizar los indicadores
    indicadores.forEach((indicador, i) => {
        const activo = i === diapositivaActual;

        indicador.classList.toggle("activo", activo);

        if (activo) {
            indicador.setAttribute("aria-current", "true");
        } else {
            indicador.removeAttribute("aria-current");
        }
    });
}

// Botón anterior
if (botonAnterior) {
    botonAnterior.addEventListener("click", () => {
        mostrarDiapositiva(diapositivaActual - 1);
    });
}

// Botón siguiente
if (botonSiguiente) {
    botonSiguiente.addEventListener("click", () => {
        mostrarDiapositiva(diapositivaActual + 1);
    });
}

// Navegación mediante indicadores
indicadores.forEach((indicador, indice) => {
    indicador.addEventListener("click", () => {
        mostrarDiapositiva(indice);
    });
});


/* =========================================
   AÑO AUTOMÁTICO DEL FOOTER
========================================= */

const anio = document.getElementById("anio");

if (anio) {
    anio.textContent = new Date().getFullYear();
}


/* =========================================
   ANIMACIÓN DE ELEMENTOS AL APARECER
========================================= */

const elementosAnimados = document.querySelectorAll(
    ".proyecto-card, .formacion-card, .habilidad-card, .certificacion-card"
);

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
        (entradas, observer) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observer.unobserve(entrada.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    elementosAnimados.forEach((elemento) => {
        elemento.classList.add("aparecer");
        observador.observe(elemento);
    });
}


/* =========================================
   CERRAR MENÚ AL CAMBIAR A ESCRITORIO
========================================= */

window.addEventListener("resize", () => {
    if (window.innerWidth > 800 && menuPrincipal && menuToggle) {
        menuPrincipal.classList.remove("abierto");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
    }
});


/* =========================================
   INICIALIZAR CARRUSEL
========================================= */

mostrarDiapositiva(0);


