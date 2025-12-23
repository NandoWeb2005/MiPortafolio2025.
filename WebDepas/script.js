// Animaciones
AOS.init({ duration: 1000, once: true });

// WhatsApp
function cotizarWhatsApp(ref) {
    const tel = "51989344159";
    const msg = encodeURIComponent(`Hola LUMINA, solicito información sobre: ${ref}`);
    window.open(`https://wa.me/${tel}?text=${msg}`, '_blank');
}

// Scroll Suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});