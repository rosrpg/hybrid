// =========================================
// 1. CATÁLOGO DE PRODUCTOS (EDITABLE)
// =========================================
const PRODUCTS = [
  {
    id: 1,
    name: "Amuleto de Eclipse",
    category: "magia",
    price: 1500,
    badge: "Reliquia",
    desc: "Oculta el aura híbrida del portador durante 24 horas en zonas vigiladas.",
    img: "https://unsplash.com"
  },
  {
    id: 2,
    name: "Zorro Fénix Bebé",
    category: "mascotas",
    price: 3200,
    badge: "Compañero",
    desc: "Pequeña criatura espiritual de pelaje cálido que sigue fielmente a su dueño.",
    img: "https://unsplash.com"
  },
  {
    id: 3,
    name: "Ático en Gangnam",
    category: "estilo",
    price: 5000,
    badge: "Propiedad",
    desc: "Apartamento de lujo con ventanales panorámicos y vista nocturna a Seúl.",
    img: "https://unsplash.com"
  },
  {
    id: 4,
    name: "Elixir de Memoria",
    category: "magia",
    price: 950,
    badge: "Consumible",
    desc: "Frasco cristalino que permite recordar con nitidez un suceso olvidado.",
    img: "https://unsplash.com"
  },
  {
    id: 5,
    name: "Cambio de Rango / Color",
    category: "foro",
    price: 1200,
    badge: "Perfil",
    desc: "Personaliza el título debajo de tu avatar o solicita un destello especial.",
    img: "https://unsplash.com"
  },
  {
    id: 6,
    name: "Cuervo Mensajero",
    category: "mascotas",
    price: 1800,
    badge: "Compañero",
    desc: "Entrega cartas selladas a cualquier punto de la ciudad sin ser interceptado.",
    img: "https://unsplash.com"
  }
];

// =========================================
// 2. CUPONES DE DESCUENTO VÁLIDOS
// =========================================
const COUPONS = {
  "HYBRID10":  { type: "percent", value: 10,  label: "10% de descuento de bienvenida" },
  "LUNA20":    { type: "percent", value: 20,  label: "20% de descuento nocturno" },
  "REGALO500": { type: "fixed",   value: 500, label: "500 ₩ de regalo directo" }
};

// Estado de la tienda
let cart = [];
let activeCoupon = null;
let currentCategory = "all";

// Elementos DOM
const productsGrid = document.getElementById("productsGrid");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const subtotalText = document.getElementById("subtotalText");
const discountText = document.getElementById("discountText");
const totalText = document.getElementById("totalText");

// Renderizar catálogo
function renderProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const matchText = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  productsGrid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-img-wrap">
        <span class="product-badge">${p.badge}</span>
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-foot">
          <span class="product-price">${p.price.toLocaleString()} ₩</span>
          <button type="button" class="add-btn" onclick="addToCart(${p.id})">+ Agregar</button>
        </div>
      </div>
    </article>
  `).join("");
}

// Agregar al carrito
window.addToCart = function(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const product = PRODUCTS.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
};

// Cambiar cantidad / Quitar
window.changeQty = function(id, delta) {
  const idx = cart.findIndex(item => item.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCart();
};

// Actualizar vista del carrito y cálculos
function updateCart() {
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountEl.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="cart-empty">Tu bolsa está vacía. ¡Explora el catálogo!</div>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <b>${item.name}</b>
          <small>${(item.price * item.qty).toLocaleString()} ₩</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  let discount = 0;

  if (activeCoupon && subtotal > 0) {
    if (activeCoupon.type === "percent") {
      discount = Math.round(subtotal * (activeCoupon.value / 100));
    } else {
      discount = Math.min(subtotal, activeCoupon.value);
    }
  }

  const finalTotal = Math.max(0, subtotal - discount);

  subtotalText.textContent = `${subtotal.toLocaleString()} ₩`;
  discountText.textContent = `- ${discount.toLocaleString()} ₩`;
  totalText.textContent = `${finalTotal.toLocaleString()} ₩`;
}

// Aplicar cupón
document.getElementById("applyCouponBtn").addEventListener("click", () => {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const msgEl = document.getElementById("couponMsg");

  if (COUPONS[code]) {
    activeCoupon = { code, ...COUPONS[code] };
    msgEl.textContent = `✓ Cupón ${code} aplicado (${activeCoupon.label})`;
    msgEl.style.color = "var(--accent2)";
  } else {
    activeCoupon = null;
    msgEl.textContent = "✕ Cupón no válido o expirado.";
    msgEl.style.color = "var(--accent)";
  }
  updateCart();
});

// Generar Ticket Final
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Agrega al menos un artículo a tu bolsa antes de generar el ticket.");
    return;
  }

  const charName = document.getElementById("charName").value.trim() || "Personaje sin especificar";
  const orderId = "HYB-" + Math.floor(100000 + Math.random() * 900000);
  const dateStr = new Date().toLocaleDateString("es-ES");

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  let discount = 0;
  if (activeCoupon) {
    discount = activeCoupon.type === "percent"
      ? Math.round(subtotal * (activeCoupon.value / 100))
      : Math.min(subtotal, activeCoupon.value);
  }
  const finalTotal = Math.max(0, subtotal - discount);

  const itemsListHTML = cart.map(i => `<div>• ${i.qty}x <b>${i.name}</b> — ${(i.price * i.qty).toLocaleString()} ₩</div>`).join("");
  const itemsListBB = cart.map(i => `[*] ${i.qty}x [b]${i.name}[/b] — ${(i.price * i.qty).toLocaleString()} ₩`).join("\n");

  document.getElementById("ticketPreview").innerHTML = `
    <h4>RECIBO #${orderId}</h4>
    <div><b>Comprador:</b> ${charName}</div>
    <div><b>Fecha:</b> ${dateStr}</div>
    <div style="margin: 8px 0; padding: 8px 0; border-top: 1px dashed var(--line); border-bottom: 1px dashed var(--line);">
      ${itemsListHTML}
    </div>
    <div><b>Subtotal:</b> ${subtotal.toLocaleString()} ₩</div>
    <div><b>Cupón usado:</b> ${activeCoupon ? `${activeCoupon.code} (-${discount.toLocaleString()} ₩)` : "Ninguno"}</div>
    <div style="font-size: 13px; color: var(--accent); margin-top: 4px;"><b>TOTAL PAGADO: ${finalTotal.toLocaleString()} ₩</b></div>
  `;

  document.getElementById("ticketBBCode").value =
`[quote="[b]TICKET DE COMPRA — HYBRID SHOP (${orderId})[/b]"]
[b]Personaje:[/b] ${charName}
[b]Fecha:[/b] ${dateStr}

[b]Artículos adquiridos:[/b]
[list]
${itemsListBB}
[/list]
[b]Subtotal:[/b] ${subtotal.toLocaleString()} ₩
[b]Descuento / Cupón:[/b] ${activeCoupon ? `${activeCoupon.code} (-${discount.toLocaleString()} ₩)` : "Sin descuento"}
[b]TOTAL A DESCONTAR:[/b] [color=#f472a2]${finalTotal.toLocaleString()} ₩[/color]
[/quote]`;

  document.getElementById("ticketModal").classList.add("open");
});

// Copiar BBCode
document.getElementById("copyTicketBtn").addEventListener("click", () => {
  const textarea = document.getElementById("ticketBBCode");
  textarea.select();
  navigator.clipboard.writeText(textarea.value);
  document.getElementById("copyTicketBtn").textContent = "✓ ¡Copiado!";
  setTimeout(() => {
    document.getElementById("copyTicketBtn").textContent = "📋 Copiar para el Foro";
  }, 2000);
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("ticketModal").classList.remove("open");
});

// Filtros por categoría y búsqueda
document.getElementById("catTabs").addEventListener("click", (e) => {
  if (!e.target.classList.contains("cat-tab")) return;
  document.querySelectorAll(".cat-tab").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  currentCategory = e.target.dataset.cat;
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", renderProducts);

// Alternar Tema Claro / Oscuro
document.getElementById("themeBtn").addEventListener("click", () => {
  const html = document.documentElement;
  if (html.getAttribute("data-theme") === "light") {
    html.removeAttribute("data-theme");
  } else {
    html.setAttribute("data-theme", "light");
  }
});

// Inicializar
renderProducts();
