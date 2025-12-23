// 1. Aseguramos que las funciones sean visibles para el HTML (window)
window.carritoGlobal = JSON.parse(localStorage.getItem('nexus_cart')) || [];

window.toggleCarrito = () => {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;

    if (modal.style.display === "none" || modal.style.display === "") {
        modal.style.display = "flex";
        window.renderizarCarritoModal(); 
    } else {
        modal.style.display = "none";
    }
};

window.renderizarCarritoModal = () => {
    const container = document.getElementById('cart-items-container');
    const totalLabel = document.getElementById('cart-total-price');
    
    if (!container || !totalLabel) return;

    container.innerHTML = "";
    let total = 0;

    if (window.carritoGlobal.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#a1a1a1; margin-top:20px;">Tu carrito está vacío</p>`;
    } else {
        window.carritoGlobal.forEach((item, index) => {
            const subtotal = item.precio * (item.cantidad || 1);
            total += subtotal;
            
            // Generación de HTML con la nueva estructura de imagen y alineación
            container.innerHTML += `
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:15px; background: #fff; padding: 10px; border-radius: 10px; border: 1px solid #eee;">
                    
                    <img src="${item.imagen}" alt="${item.nombre}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    
                    <div style="flex: 1;">
                        <h4 style="margin:0; font-size: 0.9rem; color: #333;">${item.nombre}</h4>
                        <small style="color: #007aff;">${item.cantidad || 1} x S/ ${item.precio.toFixed(2)}</small>
                    </div>

                    <div style="text-align: right;">
                        <span style="display:block; font-weight:bold; font-size: 0.9rem; color: #333;">S/ ${subtotal.toFixed(2)}</span>
                        <button onclick="eliminarDelCarrito(${index})" style="color:#ff4d4d; background:none; border:none; cursor:pointer; padding: 5px;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        });
    }
    totalLabel.innerText = `S/ ${total.toFixed(2)}`;
};

window.agregarAlCarritoGlobal = (producto) => {
    const itemExistente = window.carritoGlobal.find(item => item.nombre === producto.nombre);
    
    if (itemExistente) {
        itemExistente.cantidad = (itemExistente.cantidad || 1) + 1;
    } else {
        window.carritoGlobal.push({ ...producto, cantidad: 1 });
    }
    
    localStorage.setItem('nexus_cart', JSON.stringify(window.carritoGlobal));
    window.actualizarContador();
    alert(`¡${producto.nombre} añadido a tus selecciones!`);
};

window.eliminarDelCarrito = (index) => {
    window.carritoGlobal.splice(index, 1);
    localStorage.setItem('nexus_cart', JSON.stringify(window.carritoGlobal));
    window.actualizarContador();
    window.renderizarCarritoModal(); 
};

window.actualizarContador = () => {
    const countLabel = document.getElementById('cart-count');
    if (countLabel) {
        const totalItems = window.carritoGlobal.reduce((acc, item) => acc + (item.cantidad || 1), 0);
        countLabel.innerText = totalItems;
    }
};

document.addEventListener('DOMContentLoaded', window.actualizarContador);