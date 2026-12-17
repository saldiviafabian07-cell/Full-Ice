const DEMO_CONFIG = {
  ownerWhatsapp: '56900000000', // Reemplazar por el WhatsApp real antes de publicar.
  transfer: {
    bank: 'Banco de prueba',
    details: 'Cuenta vista · 000 000 000\nRUT: XX.XXX.XXX-X\npedidos@fullice.cl'
  }
};

const products = [
  {
    id: 'fi-001', name: 'Ramones Jumbolace', brand: 'Rick Owens', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85',
    description: 'Modelo referencial de silueta alta, suela marcada y presencia oscura. La disponibilidad se confirma antes de solicitarlo.'
  },
  {
    id: 'fi-002', name: 'Geobasket', brand: 'Rick Owens', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85',
    description: 'Modelo referencial de volumen alto y contraste blanco/negro para un look de impacto.'
  },
  {
    id: 'fi-003', name: 'Track Sneaker', brand: 'Balenciaga', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85',
    description: 'Runner de proporciones chunky y estética técnica. Se solicita por talla y color.'
  },
  {
    id: 'fi-004', name: 'Strike Boot', brand: 'Balenciaga', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=900&q=85',
    description: 'Bota de perfil fuerte y limpio, pensada para outfits de invierno y streetwear oscuro.'
  },
  {
    id: 'fi-005', name: 'Atelier Shoes', brand: 'Numeris', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85',
    description: 'Modelo referencial de Numeris con una lectura de lujo contemporáneo y detalles limpios.'
  },
  {
    id: 'fi-006', name: 'Atelier Hoodie', brand: 'Numeris', category: 'Ropa', price: null,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
    description: 'Polerón de silueta amplia para acompañar la selección de calzado con una capa más relajada.'
  },
  {
    id: 'fi-007', name: 'CC Runner', brand: 'Chanel', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85',
    description: 'Runner de inspiración clásica con un acabado elegante y fácil de combinar.'
  },
  {
    id: 'fi-008', name: 'Classic Chain', brand: 'Chanel', category: 'Accesorios', price: null,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85',
    description: 'Accesorio de acabado metálico para sumar un detalle elegante al outfit.'
  },
  {
    id: 'fi-009', name: 'Boost Runner', brand: 'Yeezy', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85',
    description: 'Runner de línea orgánica y deportiva, pensado para usar todos los días.'
  },
  {
    id: 'fi-010', name: 'Slide Mono', brand: 'Yeezy', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85',
    description: 'Modelo de perfil minimalista y cómodo para looks relajados.'
  },
  {
    id: 'fi-011', name: 'Samba OG', brand: 'Adidas', category: 'Calzado', price: null,
    image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=85',
    description: 'Clásico de perfil bajo que funciona con outfits limpios, casuales y urbanos.'
  },
  {
    id: 'fi-012', name: 'Trefoil Cap', brand: 'Adidas', category: 'Accesorios', price: null,
    image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85',
    description: 'Gorra sencilla para cerrar el look con un detalle deportivo y limpio.'
  }
];

if (Array.isArray(window.CATALOG_PRODUCTS) && window.CATALOG_PRODUCTS.length) {
  products.splice(0, products.length, ...window.CATALOG_PRODUCTS);
}

const state = {
  category: 'Todos',
  search: '',
  cart: loadCart(),
  activeProduct: null,
  orderMessage: ''
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const formatPrice = value => value == null ? 'Consultar' : new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(value);

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('full-ice-cart') || '[]');
  } catch {
    return [];
  }
}

function saveCart() {
  try { localStorage.setItem('full-ice-cart', JSON.stringify(state.cart)); } catch { /* Storage is optional for the demo. */ }
}

function getProduct(productId) {
  return products.find(product => product.id === productId);
}

function getCartQuantity() {
  return state.cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartSubtotal() {
  const hasUnpricedProduct = state.cart.some(item => {
    const product = getProduct(item.productId);
    return !product || product.price == null;
  });
  if (hasUnpricedProduct) return null;
  return state.cart.reduce((total, item) => total + getProduct(item.productId).price * item.quantity, 0);
}

function populateFilters() {
  const brands = [...new Set(products.map(product => product.brand))];
  $('#brandFilter').insertAdjacentHTML('beforeend', brands.map(brand => `<option value="${brand}">${brand}</option>`).join(''));
}

function filteredProducts() {
  const brand = $('#brandFilter').value;
  const query = state.search.trim().toLowerCase();
  return products.filter(product => {
    const matchesCategory = state.category === 'Todos' || product.category === state.category;
    const matchesBrand = brand === 'Todas' || product.brand === brand;
    const matchesSearch = !query || [product.name, product.brand, product.category].join(' ').toLowerCase().includes(query);
    return matchesCategory && matchesBrand && matchesSearch;
  });
}

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-visual">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">${product.category}</span>
        <button class="product-detail-trigger" data-product-id="${product.id}" type="button" aria-label="Ver detalle de ${product.name}"></button>
        <button class="quick-add" data-add-id="${product.id}" type="button" aria-label="Agregar ${product.name} al carrito">＋</button>
      </div>
      <div class="product-info">
        <div><p class="product-brand">${product.brand}</p><h3>${product.name}</h3></div>
        <span class="availability-pill">POR ENCARGO</span>
      </div>
      <div class="product-price-row"><span class="product-price">${formatPrice(product.price)} <small>PRECIO</small></span><button class="text-link" data-product-id="${product.id}" type="button">Detalle <span>↗</span></button></div>
    </article>`;
}

function brandSlug(brand) {
  return brand.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function renderCatalog() {
  const visibleProducts = filteredProducts();
  const brands = [...new Set(visibleProducts.map(product => product.brand))];
  $('#productGrid').innerHTML = brands.map(brand => {
    const brandProducts = visibleProducts.filter(product => product.brand === brand);
    const modelLabel = brandProducts.length === 1 ? 'MODELO' : 'MODELOS';
    return `<section class="brand-section" id="brand-${brandSlug(brand)}">
      <div class="brand-section-head"><div><span class="brand-section-kicker">SELECCIÓN / ${String(brands.indexOf(brand) + 1).padStart(2, '0')}</span><h3>${brand}</h3></div><span class="brand-section-count">${brandProducts.length} ${modelLabel} <b>↗</b></span></div>
      <div class="brand-product-grid">${brandProducts.map(productCard).join('')}</div>
    </section>`;
  }).join('');
  $('#emptyState').classList.toggle('hidden', visibleProducts.length > 0);
  const totalText = visibleProducts.length === 1 ? '1 modelo visible' : `${visibleProducts.length} modelos visibles`;
  $('#catalogStatus').textContent = state.search ? `${totalText} para “${state.search}”` : totalText;
}

function updateCartUI() {
  const quantity = getCartQuantity();
  $('#cartCount').textContent = quantity;
  $('#drawerCount').textContent = quantity;
  $('#cartEmpty').hidden = quantity > 0;
  $('#cartSummary').hidden = quantity === 0;
  $('#cartSubtotal').textContent = formatPrice(getCartSubtotal());

  $('#cartItems').innerHTML = state.cart.map(item => {
    const product = getProduct(item.productId);
    if (!product) return '';
    return `<div class="cart-item">
      <img src="${product.image}" alt="${product.name}">
      <div><h3>${product.name}</h3><p>${product.brand} · ${item.size} · ${item.color}</p><div class="quantity-control"><button data-quantity-action="decrease" data-item-key="${item.key}" type="button" aria-label="Reducir cantidad">−</button><span>${item.quantity}</span><button data-quantity-action="increase" data-item-key="${item.key}" type="button" aria-label="Aumentar cantidad">＋</button><button class="text-link" data-quantity-action="remove" data-item-key="${item.key}" type="button">Quitar</button></div></div>
      <span class="cart-item-price">${formatPrice(product.price)}</span>
    </div>`;
  }).join('');
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function addToCart(productId, size = 'Única', color = 'Según foto') {
  const key = `${productId}-${size}-${color}`;
  const current = state.cart.find(item => item.key === key);
  if (current) current.quantity += 1;
  else state.cart.push({ key, productId, size, color, quantity: 1 });
  saveCart();
  updateCartUI();
  showToast('Agregado a tu selección.');
}

function openModal(productId) {
  const product = getProduct(productId);
  if (!product) return;
  state.activeProduct = product;
  $('#modalProductImage').src = product.image;
  $('#modalProductImage').alt = product.name;
  $('#modalProductMeta').innerHTML = `<span></span> ${product.brand}`;
  $('#modalProductName').textContent = product.name;
  $('#modalProductPrice').textContent = formatPrice(product.price);
  $('#modalProductDescription').textContent = product.description;
  $('#productModal').hidden = false;
  $('#productModalBackdrop').hidden = false;
  document.body.classList.add('modal-open');
}

function closeModal() {
  $('#productModal').hidden = true;
  $('#productModalBackdrop').hidden = true;
  document.body.classList.remove('modal-open');
}

function setCartOpen(isOpen) {
  $('#cartDrawer').classList.toggle('is-open', isOpen);
  $('#cartDrawer').setAttribute('aria-hidden', String(!isOpen));
  $('#drawerBackdrop').hidden = !isOpen;
  if (!isOpen) resetDrawerView();
}

function resetDrawerView() {
  $('#cartView').hidden = false;
  $('#checkoutView').hidden = true;
  $('#orderSuccess').hidden = true;
}

function buildOrderMessage(customer) {
  const items = state.cart.map(item => {
    const product = getProduct(item.productId);
    return `• ${item.quantity}x ${product.brand} — ${product.name} / talla ${item.size} / ${item.color}`;
  }).join('\n');
  return `Hola Full Ice, quiero solicitar este pedido:\n\n${items}\n\nPrecio: a confirmar\n\nCliente: ${customer.name}\nWhatsApp: ${customer.phone}\nCiudad/comuna: ${customer.location}${customer.note ? `\nNota: ${customer.note}` : ''}`;
}

function prepareOrder(event) {
  event.preventDefault();
  if (!state.cart.length) return;
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  state.orderMessage = buildOrderMessage(data);
  $('#transferBank').textContent = DEMO_CONFIG.transfer.bank;
  $('#transferDetails').innerHTML = DEMO_CONFIG.transfer.details.replaceAll('\n', '<br>');
  $('#whatsappLink').href = `https://wa.me/${DEMO_CONFIG.ownerWhatsapp}?text=${encodeURIComponent(state.orderMessage)}`;
  $('#checkoutView').hidden = true;
  $('#orderSuccess').hidden = false;
  showToast('Pedido preparado.');
}

function copyOrder() {
  if (!state.orderMessage) return;
  navigator.clipboard?.writeText(state.orderMessage).then(() => showToast('Resumen copiado.')).catch(() => showToast('Selecciona y copia el resumen desde WhatsApp.'));
}

function bindEvents() {
  $$('.filter-tab').forEach(button => button.addEventListener('click', () => {
    $$('.filter-tab').forEach(tab => tab.classList.remove('active'));
    button.classList.add('active');
    state.category = button.dataset.category;
    renderCatalog();
  }));

  $('#brandFilter').addEventListener('change', renderCatalog);
  $('#searchInput').addEventListener('input', event => { state.search = event.target.value; renderCatalog(); });
  $('#searchToggle').addEventListener('click', () => {
    const panel = $('#searchPanel');
    const isOpen = panel.classList.toggle('open');
    panel.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) window.setTimeout(() => $('#searchInput').focus(), 50);
  });
  $('#searchClose').addEventListener('click', () => { $('#searchPanel').classList.remove('open'); $('#searchPanel').setAttribute('aria-hidden', 'true'); });

  $('#productGrid').addEventListener('click', event => {
    const detailTarget = event.target.closest('[data-product-id]');
    const addTarget = event.target.closest('[data-add-id]');
    if (addTarget) { event.stopPropagation(); addToCart(addTarget.dataset.addId); return; }
    if (detailTarget) openModal(detailTarget.dataset.productId);
  });

  $('#modalClose').addEventListener('click', closeModal);
  $('#productModalBackdrop').addEventListener('click', closeModal);
  $('#modalAddButton').addEventListener('click', () => {
    if (!state.activeProduct) return;
    addToCart(state.activeProduct.id, $('#modalSize').value, $('#modalColor').value);
    closeModal();
    setCartOpen(true);
  });

  $('#cartToggle').addEventListener('click', () => setCartOpen(true));
  $('#cartClose').addEventListener('click', () => setCartOpen(false));
  $('#drawerBackdrop').addEventListener('click', () => setCartOpen(false));
  $('#emptyGoCatalog').addEventListener('click', () => { setCartOpen(false); document.querySelector('#catalogo').scrollIntoView({ behavior: 'smooth' }); });

  $('#cartItems').addEventListener('click', event => {
    const action = event.target.closest('[data-quantity-action]');
    if (!action) return;
    const item = state.cart.find(entry => entry.key === action.dataset.itemKey);
    if (!item) return;
    if (action.dataset.quantityAction === 'increase') item.quantity += 1;
    if (action.dataset.quantityAction === 'decrease') item.quantity -= 1;
    if (action.dataset.quantityAction === 'remove' || item.quantity <= 0) state.cart = state.cart.filter(entry => entry.key !== item.key);
    saveCart();
    updateCartUI();
  });

  $('#checkoutButton').addEventListener('click', () => { $('#cartView').hidden = true; $('#checkoutView').hidden = false; });
  $('#backToCart').addEventListener('click', resetDrawerView);
  $('#checkoutForm').addEventListener('submit', prepareOrder);
  $('#copyOrderButton').addEventListener('click', copyOrder);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeModal(); setCartOpen(false); $('#searchPanel').classList.remove('open'); }
  });
}

populateFilters();
renderCatalog();
updateCartUI();
bindEvents();
