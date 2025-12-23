// 1. Definimos tus productos "fijos" para la web
const productosFijos = [
    {
        nombre: "iPhone 15 Pro Max",
        precio: 4500.00,
        categoria: "Teléfonos",
        descripcion: "Titanio natural, chip A17 Pro, el sistema de cámaras más avanzado en un iPhone.",
        imagen: "productos/Iphone15ProMax.webp"
    },
    {
        nombre: "Laptop Gamer ASUS ROG",
        precio: 5200.00,
        categoria: "Informática",
        descripcion: "Procesador i9, RTX 4070, 32GB RAM. Ideal para software engineering y gaming.",
        imagen: "productos/LaptopGamer.webp"
    },
    {
        nombre: "Audífonos Sony XM5",
        precio: 1300.00,
        categoria: "Electrónica",
        descripcion: "Cancelación de ruido líder en la industria y calidad de sonido excepcional.",
        imagen: "productos/AudifonosSonyXM5.webp"
    },
    {
        nombre: "Smartwatch Series 9",
        precio: 1800.00,
        categoria: "Joyas y Relojes",
        descripcion: "Sigue tu salud de cerca y mantente conectado siempre.",
        imagen: "productos/SmartwatchSeries9.webp"
    },
    {
        nombre: "Polera Verde",
        precio: 89.90,
        categoria: "Ropa de Hombre",
        descripcion: "Polera de algodón premium con capucha y bolsillo canguro.",
        imagen: "productos/PoleraVerde.webp"
    },
    {
        nombre: "Monitor Gamer Teros TE-2765G",
        precio: 875.00,
        categoria: "Informática",
        descripcion: "Monitor Gamer Teros TE-2765G 27 Va Curvo 165Hz 2560X1440 Qhd.",
        imagen: "productos/MonitorTE-2765G.webp"
    },
    {
        nombre: "Monitor Gamer MSI MAG 27C6F",
        precio: 542.00,
        categoria: "Informática",
        descripcion: "MONITOR GAMER MSI MAG 27C6F 27″ / 180HZ/ CURVO/ FULLHD/ VA",
        imagen: "productos/MSI-MAG27c6F.webp"
    },
    {
        nombre: "Tarjeta gráfica ASUS TUF RTX 5060",
        precio: 542.00,
        categoria: "Informática",
        descripcion: "8GB GDDR7, PCIe 5.0, HDMI y DisplayPort, ideal para gamers.",
        imagen: "productos/rtx5060.webp"
    },
    {
        nombre: "Tarjeta gráfica MSI RTX 3060 12GB",
        precio: 1231.00,
        categoria: "Informática",
        descripcion: "NVIDIA GEFORCE RTX 3060 12GB VENTUS 2X OC GDDR6.",
        imagen: "productos/rtx3060.webp"
    },
    {
        nombre: "Mouse Inalambrico Logitech G305",
        precio: 1231.00,
        categoria: "Informática",
        descripcion: "Mouse inalámbrico Logitech G305 Lightspeed para juegos Negro",
        imagen: "productos/Logitech G305.webp"
    },
    {
        nombre: "Mouse Inalambrico Logitech G502",
        precio: 333.00,
        categoria: "Informática",
        descripcion: "Ratón inalámbrico Logitech G502 Lightspeed con sensor Hero 25K.",
        imagen: "productos/LogitechG502.webp"
    },
    {
        nombre: "Teclado gamer Coolbox T4G",
        precio: 119.00,
        categoria: "Informática",
        descripcion: "Teclado retroiluminado ideal para setups de entrada.",
        imagen: "productos/TecladoGamer.webp"
    },
    {
        nombre: "Teclado Gamer Thunderobot Mecanico",
        precio: 119.00,
        categoria: "Informática",
        descripcion: "Tamaño compacto para ganar más espacio y comodidad.",
        imagen: "productos/TecladoGamer ThunderobotMecanico.webp"
    },
    {
        nombre: "Teclado Mecanico 60% E-yooso Z11",
        precio: 159.00,
        categoria: "Informática",
        descripcion: "Teclado de alto rendimiento con Switch Blue Original.",
        imagen: "productos/TecladoMecanico60.webp"
    },
    {
        nombre: "TECLADO MECANICO ANTRYX MK825",
        precio: 159.00,
        categoria: "Informática",
        descripcion: "Factor de forma 69%, tamaño compacto y 20 efectos de luz.",
        imagen: "productos/AntryxTeclado.webp"
    },
    {
        nombre: "Audifonos Gamer Logitech G635",
        precio: 449.00,
        categoria: "Informática",
        descripcion: "Auriculares con cable de alta calidad y sonido envolvente.",
        imagen: "productos/G635.webp"
    },
    {
        nombre: "Audifonos KZ ZSN PRO X",
        precio: 449.00,
        categoria: "Informática",
        descripcion: "KZ ZSN Pro X Metal Earphones 1BA+1DD Hybrid technology.",
        imagen: "productos/KZZSNPRO.webp"
    },
    {
        nombre: "PC GAMER HIGH END",
        precio: 10629.00,
        categoria: "Informática",
        descripcion: "Core i9-14900K/32GB RAM/1TB NVME M.2/RTX 4070 SUPER.",
        imagen: "productos/PCGAMER.webp"
    },
    {
        nombre: "PC Gamer Haku Red Plus Ryzen 5 8600G",
        precio: 3099.00,
        categoria: "Informática",
        descripcion: "AMD Ryzen 5 8600G, 4.3GHz/5.0GHz 6 núcleos, 12 hilos, 16MB caché L3.",
        imagen: "productos/PCGAMERROJO.webp"
    },
    {
        nombre: "PC Gamer Intel Core i7",
        precio: 3099.00,
        categoria: "Informática",
        descripcion: "Computadora PC Gamer Intel Core i7 3.2Ghz Ram 16GB Disco 1TB Disco SSD 240GB Video GT 4GB Case 550W.",
        imagen: "productos/compu.webp"
    },
    {
        nombre: "Polera Hombre Yansus",
        precio: 3099.00,
        categoria: "Ropa de Hombre",
        descripcion: "Polera Hombre Yansus Bicolor Azul Capucha Melange S,M,L y XL.",
        imagen: "ropadehombre/YANSUS.webp"
    },
    {
        nombre: "Polera Hombre Yansus",
        precio: 72.90,
        categoria: "Ropa de Hombre",
        descripcion: "Polera Hombre Yansus Blanco con Estampado Letra S,M,L y XL.",
        imagen: "ropadehombre/blanca.webp"
    },
    {
        nombre: "Polera Hombre Yansus",
        precio: 72.90,
        categoria: "Ropa de Hombre",
        descripcion: "Polera Hombre Yansus Negro con Estampado S,M,L y XL.",
        imagen: "ropadehombre/negra.webp"
    },
    {
        nombre: "Polera Hombre Yansus",
        precio: 3099.00,
        categoria: "Ropa de Hombre",
        descripcion: "Polera Hombre Yansus Beige con Estampado Letra S,M,L y XL.",
        imagen: "ropadehombre/Beige.webp"
    },
    {
        nombre: "Zapatillas Urbano",
        precio: 159.90,
        categoria: "Ropa de Hombre",
        descripcion: "Zapatillas Urbano Hombre Dfy Pulse.",
        imagen: "ropadehombre/1.webp"
    },
    {
        nombre: "Zapatillas Hombre",
        precio: 140.00,
        categoria: "Ropa de Hombre",
        descripcion: "Zapatillas para hombre con diseño moderno, máxima comodidad y durabilidad garantizada",
        imagen: "ropadehombre/2.webp"
    },
    {
        nombre: "Zapatillas Hombre Lifestyle Ultra Basic",
        precio: 120.00,
        categoria: "Ropa de Hombre",
        descripcion: "NCLUYE REGALOS:+ Medias+ Pasadores adicionales+ Bolsa reciclable+ Llavero+ Pulsera",
        imagen: "ropadehombre/3.webp"
    },
    {
        nombre: "Zapatillas Urbanas Adidas Hombres If4033 Courtblock",
        precio: 195.00,
        categoria: "Ropa de Hombre",
        descripcion: "Adidas Hombres If4033 Courtblock",
        imagen: "ropadehombre/4.webp"
    },
    {
        nombre: "Zapatillas niño Vans Knu Skool Black-True White",
        precio: 230.00,
        categoria: "Ropa de Hombre",
        descripcion: "Zapatillas niño Vans Knu Skool Black-True White.",
        imagen: "ropadehombre/5.webp"
    }
];

// --- ESTADO GLOBAL ---
let productosMostrados = [...productosFijos]; // Variable para gestionar productos en pantalla
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
const productsGrid = document.getElementById('products-grid');

// --- FUNCIONES DE NOTIFICACIÓN ---
window.mostrarNotificacion = (mensaje) => {
    const container = document.getElementById('notification-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-info-circle"></i><div><p style="margin:0; font-size: 0.85rem;">${mensaje}</p></div>`;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3000);
};

// --- FUNCIONES DE RENDERIZADO ---
function mostrarProductos(lista) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';
    lista.forEach((p) => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.innerHTML = `
            <img src="${p.imagen}" alt="${p.nombre}" onclick="verDetalles('${p.nombre.replace(/'/g, "\\'")}', ${p.precio}, '${p.imagen}', '${p.categoria}', '${p.descripcion.replace(/'/g, "\\'")}')" style="cursor:pointer;">
            <div class="info">
                <span class="cat">${p.categoria}</span>
                <h3>${p.nombre}</h3>
                <p class="price">S/ ${p.precio.toFixed(2)}</p>
                <div class="actions" style="display: flex; gap: 10px;">
                    <button class="btn-add" style="flex:1;" onclick="verDetalles('${p.nombre.replace(/'/g, "\\'")}', ${p.precio}, '${p.imagen}', '${p.categoria}', '${p.descripcion.replace(/'/g, "\\'")}')">
                        <i class="fas fa-eye"></i> Detalles
                    </button>
                    <button class="btn-add" style="flex:1;" onclick="window.agregarAlCarritoGlobal({nombre:'${p.nombre.replace(/'/g, "\\'")}', precio:${p.precio}, imagen:'${p.imagen}'})">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// --- FILTROS DE CATEGORÍA ---
window.filtrarPor = (categoria) => {
    // 1. Filtramos los productos originales y guardamos en la variable global
    productosMostrados = (categoria === 'todas') ? [...productosFijos] : productosFijos.filter(p => p.categoria === categoria);
    
    // 2. Renderizamos los productos en pantalla
    mostrarProductos(productosMostrados);
    
    // Scroll suave al grid
    document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' });
};

// --- LÓGICA DEL CARRITO ---
window.agregarAlCarritoGlobal = (producto) => {
    carrito.push(producto);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContador();
    if (document.getElementById('cart-modal').style.display === 'flex') {
        window.mostrarCarrito();
    }
    window.mostrarNotificacion(`¡${producto.nombre} añadido!`);
};

window.mostrarCarrito = () => {
    const totalHtml = document.getElementById('cart-total-price');
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    container.innerHTML = '';
    let sumaTotal = 0;

    if (carrito.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:20px;">Tu carrito está vacío</p>';
    } else {
        carrito.forEach((prod, index) => {
            sumaTotal += prod.precio;
            const rutaImagen = prod.imagen || 'productos/placeholder.webp';
            container.innerHTML += `
                <div class="item-carrito" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding:10px; background:#f9f9f9; border-radius:8px;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <img src="${rutaImagen}" style="width:40px; height:40px; object-fit:cover; border-radius:4px;">
                        <div>
                            <p style="font-weight:bold; margin:0; font-size:0.9rem;">${prod.nombre}</p>
                            <small>S/ ${prod.precio.toFixed(2)}</small>
                        </div>
                    </div>
                    <button class="btn-delete-item" onclick="eliminarDelCarrito(${index})" style="background:none; border:none; color:red; cursor:pointer;">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
        });
    }
    if (totalHtml) totalHtml.innerText = `S/ ${sumaTotal.toFixed(2)}`;
};

window.eliminarDelCarrito = (index) => {
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContador();
    window.mostrarCarrito();
};

function actualizarContador() {
    const contador = document.getElementById('cart-count');
    if (contador) contador.innerText = carrito.length;
}

window.toggleCarrito = () => {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;
    modal.style.display = (modal.style.display === 'none' || modal.style.display === '') ? 'flex' : 'none';
    if (modal.style.display === 'flex') window.mostrarCarrito();
};

// --- MODAL DE DETALLES ---
window.verDetalles = (nombre, precio, imagen, categoria, descripcion) => {
    document.getElementById('view-p-img').src = imagen;
    document.getElementById('view-p-nombre').innerText = nombre;
    document.getElementById('view-p-precio').innerText = precio.toFixed(2);
    document.getElementById('view-p-descripcion').innerText = descripcion || "Sin descripción.";
    const btnSelecciones = document.querySelector('.btn-buy-now');
    if (btnSelecciones) {
        btnSelecciones.onclick = () => {
            window.agregarAlCarritoGlobal({ nombre, precio, imagen });
            window.cerrarDetalles();
        };
    }
    document.getElementById('details-modal').style.display = 'flex';
};

window.cerrarDetalles = () => {
    document.getElementById('details-modal').style.display = 'none';
};

// --- WHATSAPP ---
window.enviarWhatsApp = () => {
    if (carrito.length === 0) {
        window.mostrarNotificacion("Error: Carrito vacío");
        return;
    }
    let mensaje = "¡Hola! Quisiera realizar el siguiente pedido:\n\n";
    let total = 0;
    carrito.forEach((p, i) => {
        mensaje += `${i+1}. ${p.nombre} - S/ ${p.precio.toFixed(2)}\n`;
        total += p.precio;
    });
    mensaje += `\n*Total: S/ ${total.toFixed(2)}*`;
    const url = `https://api.whatsapp.com/send?phone=51902081866&text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
};

// --- EVENTOS INICIALES Y FILTROS ---
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Filtro por rango de precio (Afecta a la vista actual)
    const btnFilter = document.getElementById('btn-filter');
    if (btnFilter) {
        btnFilter.addEventListener('click', () => {
            const min = parseFloat(document.getElementById('min-price').value) || 0;
            const max = parseFloat(document.getElementById('max-price').value) || Infinity;
            
            // Filtramos sobre productosMostrados (la categoría actual)
            const productosFiltrados = productosMostrados.filter(p => p.precio >= min && p.precio <= max);
            mostrarProductos(productosFiltrados);
            if(productosFiltrados.length === 0) window.mostrarNotificacion("No hay productos en ese rango");
        });
    }

    // 2. Lógica de ordenamiento (MODIFICADA: Ordena solo lo que está en pantalla)
    const sortSelect = document.getElementById('sort-price');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const opcion = e.target.value;

            if (opcion === 'low') {
                productosMostrados.sort((a, b) => Number(a.precio) - Number(b.precio));
            } else if (opcion === 'high') {
                productosMostrados.sort((a, b) => Number(b.precio) - Number(a.precio));
            }
            
            mostrarProductos(productosMostrados);
        });
    }

    // 3. Lógica de búsqueda en tiempo real
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const terminoBusqueda = e.target.value.toLowerCase();

            const filtradosPorBusqueda = productosFijos.filter(producto => {
                return producto.nombre.toLowerCase().includes(terminoBusqueda) || 
                       producto.categoria.toLowerCase().includes(terminoBusqueda);
            });

            mostrarProductos(filtradosPorBusqueda);

            if (filtradosPorBusqueda.length === 0) {
                const grid = document.getElementById('products-grid');
                grid.innerHTML = `<p style="text-align:center; grid-column: 1/-1; padding: 20px;">
                    No se encontraron productos que coincidan con "${e.target.value}"
                </p>`;
            }
        });
    }

    // Inicio de la app
    mostrarProductos(productosFijos);
    actualizarContador();
});