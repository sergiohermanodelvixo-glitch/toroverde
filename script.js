const productos = [
  {
    id: 1,
    nombre: "Zapatilla Runner Pro",
    categoria: "zapatillas",
    precio: 39990,
    precioAnterior: 49990,
    imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    talla: "40, 41, 42, 43",
    color: "Negro / Verde",
    stock: 8,
    descripcion: "Zapatilla cómoda y liviana para uso diario y entrenamiento."
  },
  {
    id: 2,
    nombre: "Zapatilla Urban Black",
    categoria: "zapatillas",
    precio: 42990,
    precioAnterior: 0,
    imagen: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    talla: "39, 40, 41, 42",
    color: "Negro",
    stock: 5,
    descripcion: "Diseño urbano con estilo moderno y gran comodidad."
  },
  {
    id: 3,
    nombre: "Polera Sport Green",
    categoria: "poleras",
    precio: 14990,
    precioAnterior: 19990,
    imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    talla: "S, M, L, XL",
    color: "Verde",
    stock: 12,
    descripcion: "Polera fresca y deportiva para entrenar o vestir casual."
  },
  {
    id: 4,
    nombre: "Polera Basic Black",
    categoria: "poleras",
    precio: 12990,
    precioAnterior: 0,
    imagen: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80",
    talla: "S, M, L",
    color: "Negro",
    stock: 10,
    descripcion: "Polera básica con estilo limpio y combinable."
  },
  {
    id: 5,
    nombre: "Camiseta Training Elite",
    categoria: "camisetas",
    precio: 18990,
    precioAnterior: 22990,
    imagen: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    talla: "M, L, XL",
    color: "Verde / Blanco",
    stock: 7,
    descripcion: "Camiseta deportiva ideal para entrenamiento intenso."
  },
  {
    id: 6,
    nombre: "Camiseta Match Verde",
    categoria: "camisetas",
    precio: 19990,
    precioAnterior: 0,
    imagen: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    talla: "S, M, L, XL",
    color: "Verde oscuro",
    stock: 6,
    descripcion: "Camiseta con look competitivo y tela cómoda."
  },
  {
    id: 7,
    nombre: "Pantalón Deportivo Pro",
    categoria: "pantalones",
    precio: 24990,
    precioAnterior: 29990,
    imagen: "https://images.unsplash.com/photo-1506629905607-d9f9cf7f02e2?auto=format&fit=crop&w=800&q=80",
    talla: "M, L, XL",
    color: "Negro",
    stock: 9,
    descripcion: "Pantalón deportivo flexible y cómodo para todo uso."
  },
  {
    id: 8,
    nombre: "Pantalón Jogger Black",
    categoria: "pantalones",
    precio: 22990,
    precioAnterior: 0,
    imagen: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    talla: "S, M, L",
    color: "Negro",
    stock: 4,
    descripcion: "Jogger urbano para combinar estilo y comodidad."
  },
  {
    id: 9,
    nombre: "Short Training Fit",
    categoria: "shorts",
    precio: 16990,
    precioAnterior: 19990,
    imagen: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    talla: "S, M, L",
    color: "Negro / Verde",
    stock: 11,
    descripcion: "Short ligero y cómodo para entrenar sin molestias."
  },
  {
    id: 10,
    nombre: "Short Deportivo Dry",
    categoria: "shorts",
    precio: 15990,
    precioAnterior: 0,
    imagen: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
    talla: "M, L, XL",
    color: "Gris / Negro",
    stock: 8,
    descripcion: "Short respirable con gran libertad de movimiento."
  },
  {
    id: 11,
    nombre: "Chuteador Campo X",
    categoria: "chuteadores",
    precio: 29990,
    precioAnterior: 35990,
    imagen: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80",
    talla: "39, 40, 41, 42",
    color: "Verde / Negro",
    stock: 5,
    descripcion: "Chuteador pensado para buen agarre y velocidad."
  },
  {
    id: 12,
    nombre: "Chuteador Speed Green",
    categoria: "chuteadores",
    precio: 34990,
    precioAnterior: 0,
    imagen: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=800&q=80",
    talla: "40, 41, 42, 43",
    color: "Verde neón",
    stock: 3,
    descripcion: "Modelo ligero para jugadores rápidos y explosivos."
  }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let categoriaActual = "todos";

const contenedorProductos = document.getElementById("contenedorProductos");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const tituloSeccion = document.getElementById("tituloSeccion");

const carritoItems = document.getElementById("carritoItems");
const totalCarrito = document.getElementById("totalCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const carritoPanel = document.getElementById("carritoPanel");
const abrirCarrito = document.getElementById("abrirCarrito");
const cerrarCarrito = document.getElementById("cerrarCarrito");
const vaciarCarritoBtn = document.getElementById("vaciarCarrito");

const modal = document.getElementById("modalProducto");
const modalContenido = document.getElementById("modalContenido");
const cerrarModal = document.getElementById("cerrarModal");

const notificacion = document.getElementById("notificacion");
const btnWhatsApp = document.getElementById("btnWhatsApp");
const btnFinalizar = document.getElementById("btnFinalizar");

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarNotificacion(texto) {
  if (!notificacion) return;

  notificacion.textContent = texto;
  notificacion.classList.add("mostrar");

  setTimeout(() => {
    notificacion.classList.remove("mostrar");
  }, 2000);
}

function formatearPrecio(valor) {
  return valor.toLocaleString("es-CL");
}

function actualizarTitulo() {
  if (!tituloSeccion) return;

  if (categoriaActual === "todos") {
    tituloSeccion.textContent = "Todos los productos";
  } else {
    tituloSeccion.textContent =
      categoriaActual.charAt(0).toUpperCase() + categoriaActual.slice(1);
  }
}

function mostrarProductos(lista) {
  if (!contenedorProductos) return;

  contenedorProductos.innerHTML = "";

  if (lista.length === 0) {
    contenedorProductos.innerHTML = "<p class='sin-productos'>No se encontraron productos.</p>";
    return;
  }

  lista.forEach((producto) => {
    const precioAnteriorHTML = producto.precioAnterior > 0
      ? `<p class="precio-anterior">$${formatearPrecio(producto.precioAnterior)}</p>`
      : "";

    const ofertaHTML = producto.precioAnterior > 0
      ? `<span class="badge-oferta">Oferta</span>`
      : "";

    const card = document.createElement("div");
    card.classList.add("producto");

    card.innerHTML = `
      ${ofertaHTML}
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div class="producto-info">
        <h3>${producto.nombre}</h3>
        <p class="categoria-texto">${producto.categoria}</p>
        <p><strong>Talla:</strong> ${producto.talla}</p>
        <p><strong>Color:</strong> ${producto.color}</p>
        <p><strong>Stock:</strong> ${producto.stock}</p>
        ${precioAnteriorHTML}
        <p class="precio">$${formatearPrecio(producto.precio)}</p>

        <div class="acciones-producto">
          <button class="btn-ver" onclick="irAProducto(${producto.id})">Ver detalle</button>
          <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">Agregar</button>
        </div>
      </div>
    `;

    contenedorProductos.appendChild(card);
  });
}

function filtrarProductos() {
  const texto = buscador ? buscador.value.toLowerCase() : "";

  const filtrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaActual === "todos" || producto.categoria === categoriaActual;

    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(texto) ||
      producto.categoria.toLowerCase().includes(texto) ||
      producto.color.toLowerCase().includes(texto);

    return coincideCategoria && coincideBusqueda;
  });

  actualizarTitulo();
  mostrarProductos(filtrados);
}

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const existente = carrito.find((p) => p.id === id);

  if (existente) {
    if (existente.cantidad < producto.stock) {
      existente.cantidad++;
    } else {
      mostrarNotificacion("No hay más stock disponible");
      return;
    }
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarrito();
  renderizarCarrito();
  mostrarNotificacion("Producto agregado al carrito");
}

function sumarCantidad(id) {
  const itemCarrito = carrito.find((p) => p.id === id);
  const productoBase = productos.find((p) => p.id === id);

  if (!itemCarrito || !productoBase) return;

  if (itemCarrito.cantidad < productoBase.stock) {
    itemCarrito.cantidad++;
    guardarCarrito();
    renderizarCarrito();
  } else {
    mostrarNotificacion("Llegaste al stock máximo");
  }
}

function restarCantidad(id) {
  const producto = carrito.find((p) => p.id === id);
  if (!producto) return;

  producto.cantidad--;

  if (producto.cantidad <= 0) {
    carrito = carrito.filter((p) => p.id !== id);
  }

  guardarCarrito();
  renderizarCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter((producto) => producto.id !== id);
  guardarCarrito();
  renderizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  renderizarCarrito();
}

function renderizarCarrito() {
  if (!carritoItems || !totalCarrito || !contadorCarrito) return;

  carritoItems.innerHTML = "";

  if (carrito.length === 0) {
    carritoItems.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío.</p>`;
    totalCarrito.textContent = "0";
    contadorCarrito.textContent = "0";
    return;
  }

  let total = 0;
  let cantidadTotal = 0;

  carrito.forEach((producto) => {
    total += producto.precio * producto.cantidad;
    cantidadTotal += producto.cantidad;

    const item = document.createElement("div");
    item.classList.add("carrito-item");

    item.innerHTML = `
      <h4>${producto.nombre}</h4>
      <p>Precio: $${formatearPrecio(producto.precio)}</p>
      <p>Color: ${producto.color}</p>
      <p>Talla: ${producto.talla}</p>
      <div class="controles-cantidad">
        <button onclick="restarCantidad(${producto.id})">-</button>
        <span>${producto.cantidad}</span>
        <button onclick="sumarCantidad(${producto.id})">+</button>
      </div>
      <button class="btn-eliminar" onclick="eliminarDelCarrito(${producto.id})">Eliminar</button>
    `;

    carritoItems.appendChild(item);
  });

  totalCarrito.textContent = formatearPrecio(total);
  contadorCarrito.textContent = cantidadTotal;
}

function verDetalleEnModal(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto || !modal || !modalContenido) return;

  const precioAnteriorHTML = producto.precioAnterior > 0
    ? `<p class="precio-anterior">$${formatearPrecio(producto.precioAnterior)}</p>`
    : "";

  modalContenido.innerHTML = `
    <img src="${producto.imagen}" alt="${producto.nombre}">
    <h2>${producto.nombre}</h2>
    <p><strong>Categoría:</strong> ${producto.categoria}</p>
    <p><strong>Talla:</strong> ${producto.talla}</p>
    <p><strong>Color:</strong> ${producto.color}</p>
    <p><strong>Stock:</strong> ${producto.stock}</p>
    <p><strong>Descripción:</strong> ${producto.descripcion}</p>
    ${precioAnteriorHTML}
    <p class="precio">$${formatearPrecio(producto.precio)}</p>
    <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
  `;

  modal.classList.add("mostrar-modal");
}

function irAProducto(id) {
  window.location.href = `producto.html?id=${id}`;
}

function obtenerIdProductoDesdeURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderizarPaginaProducto() {
  const contenedorDetalle = document.getElementById("productoDetalle");
  if (!contenedorDetalle) return;

  const idProducto = obtenerIdProductoDesdeURL();
  const producto = productos.find((p) => p.id === idProducto);

  if (!producto) {
    contenedorDetalle.innerHTML = "<p>Producto no encontrado.</p>";
    return;
  }

  const precioAnteriorHTML = producto.precioAnterior > 0
    ? `<p class="precio-anterior">$${formatearPrecio(producto.precioAnterior)}</p>`
    : "";

  contenedorDetalle.innerHTML = `
    <img src="${producto.imagen}" alt="${producto.nombre}">

    <div class="producto-detalle-info">
      <h1>${producto.nombre}</h1>
      <p><strong>Categoría:</strong> ${producto.categoria}</p>
      <p><strong>Descripción:</strong> ${producto.descripcion}</p>
      <p><strong>Talla:</strong> ${producto.talla}</p>
      <p><strong>Color:</strong> ${producto.color}</p>
      <p><strong>Stock:</strong> ${producto.stock}</p>

      <div class="producto-detalle-precio">
        ${precioAnteriorHTML}
        <p class="precio">$${formatearPrecio(producto.precio)}</p>
      </div>

      <div class="producto-detalle-acciones">
        <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
        <button class="btn-ver" onclick="enviarProductoWhatsApp(${producto.id})">Consultar por WhatsApp</button>
      </div>
    </div>
  `;
}

function enviarProductoWhatsApp(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const numero = "56912345678";
  const mensaje =
    `Hola, me interesa este producto:%0A%0A` +
    `${producto.nombre}%0A` +
    `Precio: $${formatearPrecio(producto.precio)}%0A` +
    `Talla: ${producto.talla}%0A` +
    `Color: ${producto.color}`;

  const url = `https://wa.me/${numero}?text=${mensaje}`;
  window.open(url, "_blank");
}

function enviarPedidoWhatsApp() {
  if (carrito.length === 0) {
    mostrarNotificacion("Tu carrito está vacío");
    return;
  }

  let mensaje = "Hola, quiero hacer este pedido:%0A%0A";
  let total = 0;

  carrito.forEach((producto) => {
    const subtotal = producto.precio * producto.cantidad;
    total += subtotal;

    mensaje += `- ${producto.nombre} x${producto.cantidad} = $${formatearPrecio(subtotal)}%0A`;
  });

  mensaje += `%0ATotal: $${formatearPrecio(total)}`;

  const numero = "56940474272";
  const url = `https://wa.me/${numero}?text=${mensaje}`;

  window.open(url, "_blank");
}

if (buscador) {
  buscador.addEventListener("input", filtrarProductos);
}

if (botonesFiltro.length > 0) {
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((btn) => btn.classList.remove("activo"));
      boton.classList.add("activo");
      categoriaActual = boton.dataset.categoria;
      filtrarProductos();
    });
  });
}

if (abrirCarrito) {
  abrirCarrito.addEventListener("click", () => {
    carritoPanel.classList.add("abierto");
  });
}

if (cerrarCarrito) {
  cerrarCarrito.addEventListener("click", () => {
    carritoPanel.classList.remove("abierto");
  });
}

if (vaciarCarritoBtn) {
  vaciarCarritoBtn.addEventListener("click", vaciarCarrito);
}

if (cerrarModal && modal) {
  cerrarModal.addEventListener("click", () => {
    modal.classList.remove("mostrar-modal");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("mostrar-modal");
    }
  });
}

if (btnWhatsApp) {
  btnWhatsApp.addEventListener("click", (e) => {
    e.preventDefault();
    enviarPedidoWhatsApp();
  });
}

if (btnFinalizar) {
  btnFinalizar.addEventListener("click", enviarPedidoWhatsApp);
}

if (contenedorProductos) {
  mostrarProductos(productos);
}

renderizarCarrito();
renderizarPaginaProducto();