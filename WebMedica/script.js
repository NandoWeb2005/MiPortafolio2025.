// Inicializar animaciones de scroll
AOS.init({ duration: 1000, once: true });

// Formulario dinámico
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = document.querySelector('.btn-submit');
    submitBtn.innerText = "Enviando...";
    submitBtn.disabled = true;

    // Aquí conectarías con Formspree para recibir emails gratis sin backend
    // Ejemplo: fetch('https://formspree.io/f/tu-id', { method: 'POST', body: new FormData(contactForm) })

    setTimeout(() => {
        alert("¡Mensaje enviado con éxito! Nos comunicaremos contigo pronto.");
        submitBtn.innerText = "Enviar y Agendar";
        submitBtn.disabled = false;
        contactForm.reset();
    }, 1500);
});