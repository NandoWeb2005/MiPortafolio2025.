// Datos de los productos (Aquí puedes añadir más sabores fácilmente)
const products = [
    { id: 1, name: "Berry Blast", price: 7.50, color: "#FF4A8D", img: "https://cdn-icons-png.flaticon.com/512/938/938063.png" },
    { id: 2, name: "Mango Tropical", price: 7.00, color: "#FFD23F", img: "https://cdn-icons-png.flaticon.com/512/2965/2965567.png" },
    { id: 3, name: "Kiwi Fresh", price: 6.50, color: "#4CAF50", img: "https://cdn-icons-png.flaticon.com/512/822/822118.png" },
    { id: 4, name: "Coconut Dream", price: 8.00, color: "#3FB5FF", img: "https://cdn-icons-png.flaticon.com/512/2153/2153788.png" }
];

let cart = [];

// Cargar productos en la web
function displayProducts() {
    const container = document.getElementById('product-container');
    products.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3 style="color: ${product.color}">${product.name}</h3>
                <p>NZD $${product.price.toFixed(2)}</p>
                <button class="btn-primary" onclick="addToCart(${product.id})">Agregar +</button>
            </div>
        `;
    });
}

// Carrito funciones
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `;
    });

    cartCount.innerText = cart.length;
    cartTotal.innerText = total.toFixed(2);
}

function checkout() {
    if(cart.length === 0) return alert("Tu carrito está vacío");
    alert("¡Pedido recibido! Redirigiendo a pasarela de pago...");
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    
    // Simular envío de formulario
    document.getElementById('newsletter-form').onsubmit = (e) => {
        e.preventDefault();
        alert("¡Mensaje enviado con éxito! Nos contactaremos pronto.");
    };
});