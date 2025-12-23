// 1. BASE DE DATOS DE PRODUCTOS
const productos = [
    { id: 1, nombre: "Camiseta Oversize Black", precio: 25.00, categoria: "Ropa", desc: "Algodón 100% orgánico con corte relajado.", img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500" },
    { id: 2, nombre: "Hoodie Grey Minimal", precio: 45.00, categoria: "Ropa", desc: "Sudadera con capucha y forro térmico suave.", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
    { id: 3, nombre: "Pantalón Cargo Khaki", precio: 35.00, categoria: "Ropa", desc: "Múltiples bolsillos y ajuste en tobillos.", img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500" },
    { id: 4, nombre: "Chaqueta Denim Blue", precio: 60.00, categoria: "Ropa", desc: "Estilo vintage clásico con botones de cobre.", img: "https://images.unsplash.com/photo-1576871337622-98d48d365da5?w=500" },
    { id: 5, nombre: "Polera Negra", precio: 40.00, categoria: "Ropa", desc: "Polera de algodón premium color negro.", img: "img/polo.jpg" },
    { id: 6, nombre: "Polera Verde", precio: 40.00, categoria: "Ropa", desc: "Polera de algodón premium color verde bosque.", img: "img/PoleraVerde.webp" },
    { id: 7, nombre: "DenimTears", precio: 25.00, categoria: "Ropa", desc: "Polera con diseño artístico exclusivo.", img: "img/DenimTears.webp" },
    { id: 8, nombre: "GorraAplomo", precio: 25.00, categoria: "Ropa", desc: "Gorra estructurada con logo bordado.", img: "img/GorraAplomo.jpg" },
    { id: 9, nombre: "GorroAlgodon", precio: 45.00, categoria: "Ropa", desc: "Gorro tejido de algodón térmico.", img: "img/GorroAlgodon.jpg" },
    { id: 10, nombre: "Gorra Urban Snapback", precio: 15.00, categoria: "Accesorios", desc: "Visera plana y ajuste posterior.", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500" },
    { id: 11, nombre: "Lentes de Sol Retro", precio: 20.00, categoria: "Accesorios", desc: "Protección UV400 y marco de policarbonato.", img: "https://images.unsplash.com/photo-1511499767390-903390e6fbc1?w=500" },
    { id: 12, nombre: "Mochila Tech Impermeable", precio: 50.00, categoria: "Accesorios", desc: "Espacio para laptop de 15' y carga USB.", img: "https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=500" },
    { id: 13, nombre: "Reloj Minimalista Cuero", precio: 80.00, categoria: "Accesorios", desc: "Caja de acero inoxidable y correa genuina.", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500" },
    { id: 14, nombre: "CollarKey", precio: 45.00, categoria: "Accesorios", desc: "Collar compartido con diseño de llave.", img: "img/CollarKey.webp" },
    { id: 15, nombre: "Lente de Hombre", precio: 55.00, categoria: "Accesorios", desc: "Lentes de sol con diseño moderno para hombre.", img: "img/Lente.Hombre.webp"},
    { id: 16, nombre: "Collar de Parejas", precio: 30.00, categoria: "Accesorios", desc: "Set de dos collares para parejas.", img: "img/collardeparejas.webp" },
    { id: 17, nombre: "Audífonos Wireless Pro", precio: 120.00, categoria: "Tecnología", desc: "Cancelación de ruido activa y 30h de batería.", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 18, nombre: "Teclado Mecánico RGB", precio: 90.00, categoria: "Tecnología", desc: "Switches red para escritura rápida y silenciosa.", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" },
    { id: 19, nombre: "Cargador Solar Portátil", precio: 40.00, categoria: "Tecnología", desc: "Carga tus dispositivos en cualquier lugar.", img: "https://images.unsplash.com/photo-1617333604314-5735661a3ec9?w=500" },
    { id: 20, nombre: "Mouse Gamer Ergonómico", precio: 35.00, categoria: "Tecnología", desc: "DPI ajustable y botones laterales programables.", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
    { id: 21, nombre: "TecladoMecanico", precio: 120.00, categoria: "Tecnología", desc: "Teclado mecánico formato 60% ultra compacto.", img: "img/TecladoMecanico.webp" },
    { id: 22, nombre: "MonitorAsus", precio: 240.00, categoria: "Tecnología", desc: "Monitor Gamer Curvo de alta tasa de refresco.", img: "img/MonitorAsus.jpg" },
    { id: 23, nombre: "Laptop Gamer", precio: 350.00, categoria: "Tecnología", desc: "Laptop Gamer con gráficos RTX3050.", img: "img/laptopGamer.webp" },
    { id: 24, nombre: "Mouse Logitech", precio: 150.00, categoria: "Tecnología", desc: "Mouse Gamer inalámbrico de alta precisión.", img: "img/logitech.webp" },
];

// 2. VARIABLES DE ESTADO
let carrito = [];
const MI_TELEFONO = "51999888777"; 

// 3. INICIALIZACIÓN
window.onload = () => {
    renderProductos(productos);
};

// 4. FUNCIONES DE RENDERIZADO
function renderProductos(lista) {
    const contenedor = document.getElementById('contenedor-productos');
    contenedor.innerHTML = '';

    if(lista.length === 0) {
        contenedor.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888;">No encontramos lo que buscas...</p>';
        return;
    }

    lista.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => abrirModal(p.id); 
        card.innerHTML = `
            <img src="${p.img}" alt="${p.nombre}">
            <h4>${p.nombre}</h4>
            <p>${p.desc.substring(0, 40)}...</p>
            <div class="price">$${p.precio.toFixed(2)}</div>
            <button class="btn-add" style="width:100%; background:var(--primary); color:white; border:none; padding:10px; border-radius:10px; cursor:pointer; font-weight:bold;">Ver Detalle</button>
        `;
        contenedor.appendChild(card);
    });
}

// 5. LÓGICA DEL BUSCADOR
function buscarProducto() {
    const texto = document.getElementById('buscador').value.toLowerCase();
    const filtrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(texto) || 
        p.categoria.toLowerCase().includes(texto)
    );
    renderProductos(filtrados);
}

// 6. FILTRO POR CATEGORÍA
function filtrar(cat) {
    const filtrados = productos.filter(p => p.categoria === cat);
    document.getElementById('categoria-titulo').innerText = `Categoría: ${cat}`;
    renderProductos(filtrados);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 7. GESTIÓN DEL CARRITO
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const existe = carrito.find(item => item.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    
    showToast(`✓ ${producto.nombre} agregado`);
    actualizarCarrito();
}

function cambiarCantidad(id, delta) {
    const item = carrito.find(i => i.id === id);
    if (item) {
        item.cantidad += delta;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(i => i.id !== id);
        }
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    const totalItems = carrito.reduce((sum, i) => sum + i.cantidad, 0);
    document.getElementById('cart-count').innerText = totalItems;
    
    const lista = document.getElementById('lista-carrito');
    let total = 0;
    
    if(carrito.length === 0) {
        lista.innerHTML = '<p style="text-align:center; color:#999; margin-top:20px;">Tu carrito está vacío</p>';
    } else {
        lista.innerHTML = carrito.map(item => {
            total += item.precio * item.cantidad;
            return `
                <div class="item-carrito">
                    <img src="${item.img}" class="img-carrito">
                    <div style="flex:1">
                        <strong>${item.nombre}</strong><br>
                        <small>$${item.precio.toFixed(2)} c/u</small>
                    </div>
                    <div class="qty-controls">
                        <button onclick="event.stopPropagation(); cambiarCantidad(${item.id}, -1)">-</button>
                        <span>${item.cantidad}</span>
                        <button onclick="event.stopPropagation(); cambiarCantidad(${item.id}, 1)">+</button>
                    </div>
                </div>
            `;
        }).join('');
    }
    document.getElementById('total-precio').innerText = `$${total.toFixed(2)}`;
}

// 8. FUNCIONES PARA EL MODAL
function abrirModal(id) {
    const producto = productos.find(p => p.id === id);
    
    document.getElementById('modal-img').src = producto.img;
    document.getElementById('modal-nombre').innerText = producto.nombre;
    document.getElementById('modal-categoria').innerText = producto.categoria;
    document.getElementById('modal-desc').innerText = producto.desc;
    document.getElementById('modal-precio').innerText = `$${producto.precio.toFixed(2)}`;
    
    const btnAgregar = document.getElementById('modal-btn-agregar');
    btnAgregar.onclick = () => {
        agregarAlCarrito(producto.id);
        cerrarModal();
    };

    document.getElementById('modal-producto').classList.remove('modal-hidden');
}

function cerrarModal() {
    document.getElementById('modal-producto').classList.add('modal-hidden');
}

// 9. NOTIFICACIONES (NUEVO TOAST IZQUIERDO)
function showToast(mensaje) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = mensaje;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-20px)';
        toast.style.transition = '0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 10. INTERFAZ Y ENVÍO
function toggleCarrito() {
    document.getElementById('carrito-lateral').classList.toggle('carrito-hidden');
}

function enviarPedido() {
    if(carrito.length === 0) {
        alert("Agrega al menos un producto para cotizar.");
        return;
    }
    let mensaje = "¡Hola! 👋 Quisiera realizar el siguiente pedido:%0A%0A";
    carrito.forEach(i => {
        mensaje += `*${i.cantidad}x* ${i.nombre} - $${(i.precio * i.cantidad).toFixed(2)}%0A`;
    });
    mensaje += `%0A*Total Estimado: ${document.getElementById('total-precio').innerText}*%0A%0A¿Me podrían confirmar disponibilidad?`;
    const url = `https://wa.me/${MI_TELEFONO}?text=${mensaje}`;
    window.open(url, '_blank');
}