/* ============================================================
   KAROL NAILS BEAUTY EXPERT — Lógica JavaScript Principal
   ============================================================
   
   Este archivo controla la interactividad de la página web:
   1. Configuración editable (WhatsApp)
   2. Navbar dinámico (efecto de scroll y resaltado de sección activa)
   3. Menú móvil (despliegue del menú hamburguesa)
   4. Modal de Servicios (abrir y cerrar la carta completa)
   5. Redireccionamientos a WhatsApp dinámicos
   6. Desplazamiento suave (Smooth Scroll)
   
   ============================================================ */

/* ============================================================
   1. CONFIGURACIÓN EDITABLE
   ────────────────────────────────────────────────────────────
   Cambia los datos de esta sección para personalizar el número
   de WhatsApp y el mensaje de reserva predeterminado.
   ============================================================ */
const WHATSAPP_NUMBER = '573001234567'; // Escribe el número con código de país, sin espacios ni caracteres
const WHATSAPP_MESSAGE = '¡Hola! Me gustaría agendar una cita para consentirme 💅✨'; // Mensaje inicial por defecto

/* Inicialización cuando toda la página y elementos DOM están listos */
document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initMobileMenu();
    initServicesModal();
    initWhatsAppLinks();
    initSmoothScroll();
});

/* ============================================================
   2. NAVBAR DINÁMICO AL SCROLL
   ────────────────────────────────────────────────────────────
   • Agrega la clase 'scrolled' al navbar cuando se desplaza más de 50px.
   • Resalta el enlace del menú correspondiente a la sección visible.
   ============================================================ */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], footer[id]');

    // Función para manejar el fondo del navbar
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    // Función para resaltar el enlace activo en base a la sección actual
    const highlightActiveLink = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // Compensación del navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    // Registrar eventos
    window.addEventListener('scroll', () => {
        handleScroll();
        highlightActiveLink();
    });

    // Ejecutar una vez al inicio por si el usuario recarga la página a mitad
    handleScroll();
    highlightActiveLink();
}

/* ============================================================
   3. MENÚ MÓVIL (HAMBURGUESA)
   ────────────────────────────────────────────────────────────
   Controla la apertura y cierre del menú lateral en pantallas pequeñas.
   ============================================================ */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    // Abrir/Cerrar menú al hacer clic en la hamburguesa
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar el menú automáticamente al hacer clic en cualquier enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Cerrar el menú si se hace clic fuera de él
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/* ============================================================
   4. MODAL DE SERVICIOS COMPLETOS
   ────────────────────────────────────────────────────────────
   Controla el modal para visualizar la carta de precios completa.
   ============================================================ */
function initServicesModal() {
    const openBtn = document.getElementById('btnOpenMenu');
    const closeBtn = document.getElementById('btnCloseMenu');
    const modal = document.getElementById('menuModal');

    if (!openBtn || !modal) return;

    // Función para abrir el modal
    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Evita el scroll de fondo
    };

    // Función para cerrar el modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Habilita el scroll de fondo
    };

    // Eventos
    openBtn.addEventListener('click', openModal);
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Cerrar haciendo clic en el fondo borroso (overlay)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar al presionar la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/* ============================================================
   5. REDIRECCIONAMIENTOS A WHATSAPP DINÁMICOS
   ────────────────────────────────────────────────────────────
   Configura automáticamente todos los enlaces con la clase '.whatsapp-btn-action'
   para abrir el chat de WhatsApp con el mensaje personalizado.
   ============================================================ */
function initWhatsAppLinks() {
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn-action');
    const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    whatsappButtons.forEach(button => {
        button.href = whatsappUrl;
        button.setAttribute('target', '_blank');
        button.setAttribute('rel', 'noopener noreferrer');
    });

    // Lógica para botones de agendar servicios específicos en las tarjetas
    const serviceCards = document.querySelectorAll('.service-card-item');
    serviceCards.forEach(card => {
        const titleElement = card.querySelector('.service-card-title');
        if (!titleElement) return;

        // Convertir la tarjeta en un botón interactivo para agendar
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            // Evitar conflictos si se hace clic en otro enlace dentro
            if (e.target.tagName === 'A' || e.target.closest('a')) return;

            const serviceName = titleElement.textContent;
            const customMessage = `¡Hola! Me gustaría agendar una cita para el servicio: *${serviceName}* 💅✨`;
            const customUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
            window.open(customUrl, '_blank', 'noopener,noreferrer');
        });
    });
}

/* ============================================================
   6. DESPLAZAMIENTO SUAVE (SMOOTH SCROLL)
   ────────────────────────────────────────────────────────────
   Corrige el comportamiento de navegación para que la transición
   sea suave y compense el navbar fijo superior.
   ============================================================ */
function initSmoothScroll() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');

    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                const offsetPosition = targetSection.offsetTop - 80; // Ajuste para el navbar fijo

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}
