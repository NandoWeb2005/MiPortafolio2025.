/* =========================================
   1. BASE DE DATOS DE SABORES
   ========================================= */
const products = [
    {
        id: 1,
        name: "Pink Dragon Fruit",
        description: "Pitaya rosa vibrante mezclada con trozos de mango dulce.",
        price: 8.50,
        color: "#FF4A8D",
        img: "https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: 2,
        name: "Golden Kiwi Twist",
        description: "El orgullo de NZ: Kiwi amarillo puro con un toque de miel.",
        price: 7.50,
        color: "#FFD23F",
        img: "https://images.unsplash.com/photo-1585857183821-4f9b834ba44c?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: 3,
        name: "Wild Berry Swirl",
        description: "Explosión de moras silvestres y frambuesas de la granja.",
        price: 8.00,
        color: "#A24AFF",
        img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: 4,
        name: "Passion Mint",
        description: "Maracuyá fresco con hojas de menta para un toque refrescante.",
        price: 7.00,
        color: "#4CAF50",
        img: "https://images.unsplash.com/photo-1505394033343-43393b49561c?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: 5,
        name: "Blueberry Ocean",
        description: "Arándanos azules intensos con una base de crema suave.",
        price: 8.50,
        color: "#3FB5FF",
        img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: 6,
        name: "Summer Peach",
        description: "Duraznos madurados al sol de Nueva Zelanda.",
        price: 7.50,
        color: "#FF8C42",
        img: "https://images.unsplash.com/photo-1543573852-1a7bd3f59fe9?auto=format&fit=crop&q=80&w=500"
    }
];

/* =========================================
   2. ESTADO Y PERSISTENCIA
   ========================================= */
let cart = JSON.parse(localStorage.getItem('iceCreamCart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartUI();
    initContactForm();
});

/* =========================================
   3. FUNCIONES DE RENDERIZADO
   ========================================= */
function displayProducts() {
    const container = document.getElementById('product-container');
    if (!container) return; 

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="img-container">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <h3 style="color: ${product.color}">${product.name}</h3>
            <p style="font-size: 0.9rem; margin-bottom: 10px; min-height: 40px; color: #666;">
                ${product.description}
            </p>
            <p style="font-weight:bold; margin-bottom:15px; font-size: 1.2rem;">
                NZD $${product.price.toFixed(2)}
            </p>
            <button class="btn-primary" onclick="addToCart(${product.id})" style="background-color: ${product.color}; width:100%">
                <i class="fas fa-plus"></i> Agregar
            </button>
        </div>
    `).join('');
}

/* =========================================
   4. LÓGICA DEL CARRITO
   ========================================= */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        cart.push({...product});
        saveAndRefresh();
        // Abrir el carrito automáticamente
        const sidebar = document.getElementById('cart-sidebar');
        if(sidebar) sidebar.classList.add('active');
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('iceCreamCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    if (cartCount) cartCount.innerText = cart.length;
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
            <div>
                <strong style="display:block;">${item.name}</strong>
                <small style="color: #888;">$${item.price.toFixed(2)}</small>
            </div>
            <button onclick="removeFromCart(${index})" style="background:none; border:none; color: #ff4a8d; cursor:pointer; font-size: 1.1rem;">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (cartTotal) cartTotal.innerText = total.toFixed(2);
}

/* =========================================
   5. UTILIDADES E INTERFAZ
   ========================================= */
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    if(sidebar) sidebar.classList.toggle('active');
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("🍦 ¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.");
            contactForm.reset();
        });
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("El carrito está vacío.");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    alert(`🛒 ¡Pedido confirmado!\nTotal: NZD $${total.toFixed(2)}\nRedirigiendo a pasarela de pago...`);
}