/**
 * ARCHIVO DE INTERACTIVIDAD UNIFICADO - GUARDERÍA MÁGICA
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. CONTROL DEL NAVBAR (Efecto al hacer Scroll) ---
    const nav = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.padding = '0.8rem 10%'; // Menú más compacto
            nav.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.9)';
            nav.style.padding = '1.5rem 10%'; // Tamaño original
            nav.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
        }
    });

    // --- 2. ANIMACIÓN DE ENTRADA (Intersection Observer) ---
    // Hace que las fotos aparezcan con un efecto suave al bajar la página
    const fotos = document.querySelectorAll('.foto-animada');
    
    const observerOptions = {
        threshold: 0.1 // Se activa cuando se ve el 10% de la imagen
    };

    const fotoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }
        });
    }, observerOptions);

    fotos.forEach(foto => {
        // Estado inicial oculto
        foto.style.opacity = '0';
        foto.style.transform = 'scale(0.8)';
        foto.style.transition = 'all 0.8s ease-out';
        fotoObserver.observe(foto);
    });

    // --- 3. MANEJO DEL FORMULARIO DE CONTACTO ---
    const formulario = document.getElementById('form-inscripcion');

    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue

            const boton = formulario.querySelector('button');
            boton.innerText = "Enviando...";
            boton.disabled = true;

            // Simulación de envío (1.5 segundos)
            setTimeout(() => {
                formulario.innerHTML = `
                    <div style="text-align: center; padding: 40px; animation: fadeIn 0.5s ease;">
                        <i class="fas fa-check-circle" style="font-size: 4rem; color: #25D366; margin-bottom: 20px;"></i>
                        <h3 style="color: #2D3436; margin-bottom: 10px;">¡Solicitud Enviada!</h3>
                        <p>Gracias por confiar en nosotros. Nos pondremos en contacto contigo muy pronto para agendar la visita.</p>
                    </div>
                `;
            }, 1500);
        });
    }

    // --- 4. SMOOTH SCROLL (Navegación Suave) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = 80; // Ajuste para que el título no quede tapado por el menú
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log("🚀 Sistema de interactividad listo. Guardería Mágica operativa.");
});