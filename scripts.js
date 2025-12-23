/* --- 1. Lógica de Scroll Global (Barra Superior y Roadmap) --- */
window.addEventListener('scroll', () => {
    // Barra superior de lectura
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const topBar = document.getElementById("progress-bar");
    if (topBar) topBar.style.width = scrolled + "%";
});

/* --- 2. Fondo de Partículas Interconectadas (Canvas) --- */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = '#007aff'; 
            ctx.fill();
        }
        update() {
            if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
            if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.5) - 0.25;
            let directionY = (Math.random() * 0.5) - 0.25;
            particlesArray.push(new Particle(x, y, directionX, directionY, size, '#007aff'));
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
    }

    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                    + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                
                if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                    opacityValue = 1 - (distance / 20000);
                    ctx.strokeStyle = `rgba(0, 122, 255, ${opacityValue * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    window.addEventListener('resize', () => {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        init();
    });

    init();
    animate();
}

/* --- 3. SOLUCIÓN FINAL ROADMAP (Código Tanque) --- */
const animarBarraNando = () => {
    // Asegúrate de que en tu HTML el div de progreso tenga id="barra-voladora"
    const barra = document.querySelector('.timeline-progress') || document.getElementById('barra-voladora');
    const seccion = document.querySelector('.roadmap-section');

    if (!barra || !seccion) return;

    window.addEventListener('scroll', () => {
        const posicion = seccion.getBoundingClientRect();
        const pantallaH = window.innerHeight;

        // Calculamos el progreso basándonos en la visibilidad de la sección
        // El factor +200 ayuda a que la barra termine de llenarse al final de la sección
        let progreso = (pantallaH - posicion.top) / (posicion.height + 200);
        let porcentaje = Math.min(Math.max(progreso * 100, 0), 100);

        // Aplicamos estilos directos para asegurar prioridad
        barra.style.height = porcentaje + "%";
        barra.style.backgroundColor = "#007aff"; 
        barra.style.boxShadow = "0 0 20px #007aff";
    });
};

// Ejecución inmediata
animarBarraNando();