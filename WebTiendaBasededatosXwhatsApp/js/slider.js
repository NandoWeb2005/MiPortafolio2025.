const imagenesPromo = [
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80', // Banner 1
    'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1600&q=80'  // Banner 2
];

let currentSlide = 0;

function renderSlider() {
    const container = document.getElementById('slides-container');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (!container) return;

    // Renderizar Imágenes con la clase 'active' solo en la primera (index 0)
    container.innerHTML = imagenesPromo.map((src, index) => 
        `<img src="${src}" class="${index === 0 ? 'active' : ''}" alt="Promo ${index + 1}">`
    ).join('');

    // Renderizar Dots sincronizados
    if (dotsContainer) {
        dotsContainer.innerHTML = imagenesPromo.map((_, index) => 
            `<div class="dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></div>`
        ).join('');
    }
}

function moveSlide(n) {
    const slides = document.querySelectorAll('#slides-container img');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;

    // Remover clase activa del actual
    slides[currentSlide].classList.remove('active');
    if (dots.length > 0) dots[currentSlide].classList.remove('active');

    // Calcular siguiente índice de forma circular
    currentSlide = (currentSlide + n + slides.length) % slides.length;

    // Activar el nuevo slide y dot
    slides[currentSlide].classList.add('active');
    if (dots.length > 0) dots[currentSlide].classList.add('active');
}

function goToSlide(index) {
    const slides = document.querySelectorAll('#slides-container img');
    const dots = document.querySelectorAll('.dot');

    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');
    if (dots.length > 0) dots[currentSlide].classList.remove('active');

    currentSlide = index;

    slides[currentSlide].classList.add('active');
    if (dots.length > 0) dots[currentSlide].classList.add('active');
}

// Cambio automático cada 5 segundos
setInterval(() => moveSlide(1), 5000);

// Ejecutar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', renderSlider);