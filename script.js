// ===========================================
// CONSTANTES Y CONFIGURACIÓN
// ===========================================

// 1. CREDENCIALES (Adaptadas del HTML que enviaste)
const CORRECT_USERNAME = "Euslimar"; 
const CORRECT_PASSWORD = "2025"; 

// 2. LLUVIA DE FLORES
const FLOWER_EMOJIS = ['🌻', '🌹', '🌸', '💐', '🌺', '🌷']; // Emojis que caerán
const FLOWER_CREATION_INTERVAL_MS = 300; // Velocidad de caída

let loginRainInterval;
let mainRainInterval; // No se usa aún, pero lo mantenemos para futura implementación en la página principal


// ===========================================
// FUNCIONES DE LLUVIA DE FLORES (Adaptadas de createEmojiRain)
// ===========================================

/**
 * Crea un elemento de flor con animaciones y lo añade al contenedor.
 * Esta función es la nueva lógica adaptada del HTML de cumpleaños.
 */
function createFlower(container, emojiSet) {
    const emoji = document.createElement('div');
    emoji.classList.add('flower'); // Usamos la clase 'flower' que ya tenemos en nuestro CSS
    
    // Contenido aleatorio
    emoji.innerText = emojiSet[Math.floor(Math.random() * emojiSet.length)];
    
    // Posición horizontal aleatoria
    emoji.style.left = Math.random() * 100 + 'vw';
    
    // Tamaño aleatorio
    const size = Math.random() * 0.8 + 0.8; // Usamos un rango más discreto
    emoji.style.fontSize = `${size}rem`;
    
    // Duración de la animación aleatoria (entre 10s y 20s para caída lenta)
    const fallDuration = Math.random() * 10 + 10;
    emoji.style.animationDuration = `${fallDuration}s`; // Solo definimos la duración principal aquí

    // Opacidad aleatoria (usamos la propiedad del CSS para la opacidad general)
    
    container.appendChild(emoji);
    
    // Eliminar el emoji después de que termine la animación
    setTimeout(() => {
        if (emoji.parentNode) {
            emoji.parentNode.removeChild(emoji);
        }
    }, fallDuration * 1000);
}

/**
 * Inicia la creación continua de flores en un contenedor.
 */
function startFlowerRain(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    // Crear un intervalo para la creación continua
    const interval = setInterval(() => {
        createFlower(container, FLOWER_EMOJIS);
    }, FLOWER_CREATION_INTERVAL_MS);
    
    // Crear algunas flores iniciales
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createFlower(container, FLOWER_EMOJIS), i * FLOWER_CREATION_INTERVAL_MS);
    }
    
    return interval;
}

/**
 * Detiene la creación de flores usando el ID del intervalo.
 */
function stopFlowerRain(interval) {
    if (interval) {
        clearInterval(interval);
    }
}


// ===========================================
// LÓGICA DE REVELADO POR SCROLL (Intersection Observer)
// ===========================================
// Mantenemos esta lógica que es la que controla la aparición del contenido al hacer scroll

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}


// ===========================================
// EVENTO PRINCIPAL: DOMContentLoaded
// ===========================================

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginScreen = document.getElementById('login-screen');
    const mainContent = document.getElementById('main-content');
    const errorMessage = document.getElementById('error-message');

    // 1. Iniciar la lluvia de flores en la pantalla de login al cargar
    loginRainInterval = startFlowerRain('login-flower-container'); 

    // 2. Manejar el envío del formulario de login
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value.trim();

        if (usernameInput === CORRECT_USERNAME && passwordInput === CORRECT_PASSWORD) {
            // Credenciales correctas
            
            // Detener la lluvia del login
            stopFlowerRain(loginRainInterval);
            
            // Oculta la pantalla de login
            loginScreen.style.opacity = '0';
            
            setTimeout(() => {
                loginScreen.style.display = 'none';
                
                // Muestra el contenido principal de forma fluida
                mainContent.classList.remove('content-hidden');
                mainContent.classList.add('content-visible');
                
                // Iniciar la lluvia de flores en la página principal
                // Esta línea estaba faltando en el código anterior
                mainRainInterval = startFlowerRain('main-flower-container');
                
                // Ejecuta la función de revelado del scroll
                initScrollReveal(); 
            }, 500); 
            
        } else {
            // Credenciales incorrectas: Mostrar error
            errorMessage.textContent = "Error: El nombre o la clave no son correctos. ¡Inténtalo de nuevo!";
            errorMessage.style.opacity = '1';
            
            // Efecto de vibración (tomado del HTML de cumpleaños)
            const loginBox = document.querySelector('.login-box');
            loginBox.style.animation = 'shake 0.5s';
            loginBox.style.animationIterationCount = '1';
            setTimeout(() => {
                loginBox.style.animation = '';
                errorMessage.style.opacity = '0';
            }, 1000);
        }
    });
});