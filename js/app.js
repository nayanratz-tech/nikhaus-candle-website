import { products, getProductPriceForQty } from './products.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Global DOM Elements (Cart Drawer & Search Modal)
  injectGlobalPanels();

  // 2. Initialize Event Listeners
  initNavigation();
  initCartDrawer();
  initSearchModal();
  initScrollReveal();
  initQuickShop();

  // Load Initial Cart
  renderCart();
});

// Injects the shared Cart Drawer and Search Modal markup to avoid duplication across HTML files
function injectGlobalPanels() {
  // Cart Drawer
  if (!document.getElementById('cart-drawer')) {
    const drawerHtml = `
      <div id="cart-drawer" class="fixed inset-0 z-50 pointer-events-none transition-opacity duration-300 opacity-0 bg-inverse-surface/40 backdrop-blur-[2px]">
        <div class="absolute inset-y-0 right-0 w-full max-w-[460px] bg-surface shadow-2xl flex flex-col pointer-events-auto transform translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" id="cart-drawer-panel">
          
          <!-- Drawer Header -->
          <div class="px-8 pt-10 pb-6 flex justify-between items-center border-b border-outline-variant/20 bg-surface/90 backdrop-blur-xl">
            <h2 class="font-headline text-2xl text-on-surface tracking-wide">Your Bag</h2>
            <button id="close-cart-btn" aria-label="Close cart" class="text-on-surface-variant hover:text-on-surface transition-colors">
              <span class="material-symbols-outlined font-light text-2xl">close</span>
            </button>
          </div>

          <!-- Drawer Content (Scrollable) -->
          <div class="flex-1 overflow-y-auto px-8 py-8 flex flex-col gap-8 hide-scrollbar" id="cart-items-container">
            <!-- Items rendered dynamically -->
          </div>

          <!-- Gifting Box -->
          <div class="px-8 py-6 border-t border-outline-variant/10 bg-surface-container-low/30">
            <div class="flex flex-col gap-4 relative">
              <div class="absolute -inset-4 bg-surface-container-low/80 -z-10 rounded-xl opacity-0 transition-opacity duration-300" id="gift-bg-highlight"></div>
              <h4 class="font-headline text-lg text-on-surface flex items-center gap-2">
                <span class="material-symbols-outlined text-outline text-lg">redeem</span>
                Complimentary Gifting
              </h4>
              <label class="flex items-start gap-3 cursor-pointer group">
                <input class="peer sr-only" id="gift-box-checkbox" type="checkbox"/>
                <div class="w-5 h-5 border border-outline group-hover:border-primary-container peer-checked:bg-primary-container peer-checked:border-primary-container transition-all flex items-center justify-center rounded-sm">
                  <span class="material-symbols-outlined text-[14px] text-on-primary-container opacity-0 peer-checked:opacity-100 transition-opacity font-bold">check</span>
                </div>
                <span class="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Add a complimentary gift box & custom ribbon</span>
              </label>
              <textarea class="w-full bg-transparent border-b border-outline-variant/40 py-2 text-sm text-on-surface focus:outline-none resize-none placeholder-on-surface-variant/40 transition-colors" id="gift-message" placeholder="Add a personal handwritten note..." rows="2" style="display:none;"></textarea>
            </div>
          </div>

          <!-- Drawer Footer -->
          <div class="px-8 py-8 bg-surface-container-low border-t border-outline-variant/20 relative">
            <div class="relative z-10">
              <div class="flex justify-between items-end mb-2">
                <span class="text-sm text-on-surface-variant">Subtotal</span>
                <span class="font-headline text-2xl text-on-surface" id="cart-subtotal">₹0</span>
              </div>
              <div class="flex justify-between items-end mb-6 text-xs text-on-surface-variant opacity-80 uppercase tracking-wider">
                <span>Total Items</span>
                <span id="cart-total-qty">0</span>
              </div>
              <div class="text-[11px] text-[#735c00] bg-[#ffe088]/20 px-3 py-2 rounded-sm border border-[#ffe088]/30 mb-6 font-semibold hidden" id="cart-wholesale-notice">
                🎉 Bulk quantity discount applied to your order!
              </div>
              <button id="checkout-btn" class="w-full py-4 bg-on-surface text-on-primary font-label uppercase tracking-widest hover:bg-primary-container hover:text-on-primary-container transition-all btn-shine-effect rounded">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', drawerHtml);
  }

  // Search Modal
  if (!document.getElementById('search-modal')) {
    const searchHtml = `
      <div id="search-modal" class="fixed inset-0 z-50 pointer-events-none transition-opacity duration-300 opacity-0 bg-inverse-surface/40 backdrop-blur-[2px] flex items-start justify-center pt-24">
        <div class="w-full max-w-[640px] mx-4 bg-surface shadow-2xl rounded-sm border border-outline-variant/20 flex flex-col pointer-events-auto transform -translate-y-8 transition-transform duration-300" id="search-panel">
          <div class="px-6 py-4 flex items-center gap-4 border-b border-outline-variant/20">
            <span class="material-symbols-outlined text-on-surface-variant">search</span>
            <input type="text" id="search-input" placeholder="Search candles by scent, category, or name..." class="flex-1 bg-transparent text-lg text-on-surface focus:outline-none placeholder-on-surface-variant/40" />
            <button id="close-search-btn" class="text-on-surface-variant hover:text-on-surface">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          <div class="max-h-[360px] overflow-y-auto p-4 flex flex-col gap-3 hide-scrollbar" id="search-results">
            <p class="text-sm text-on-surface-variant/60 text-center py-6">Type to begin searching the Nikhaus Atelier...</p>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', searchHtml);
  }
}

// Global Cart State management using LocalStorage
export function getCart() {
  try {
    return JSON.parse(localStorage.getItem('nikhaus_cart')) || [];
  } catch {
    return [];
  }
}

export function saveCart(cart) {
  localStorage.setItem('nikhaus_cart', JSON.stringify(cart));
  renderCart();
}

export function addToCart(productId, qty = 1, scent = '') {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const selectedScent = scent || product.scents[0] || '';
  const cart = getCart();

  const existingIndex = cart.findIndex(item => item.id === productId && item.scent === selectedScent);
  if (existingIndex > -1) {
    cart[existingIndex].qty += qty;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      image: product.image,
      scent: selectedScent,
      qty: qty,
      retailPrice: product.retailPrice,
      volume: product.volume
    });
  }
  
  saveCart(cart);
  openCartDrawer();
}

function updateCartQty(productId, scent, newQty) {
  let cart = getCart();
  const index = cart.findIndex(item => item.id === productId && item.scent === scent);
  if (index > -1) {
    if (newQty <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = newQty;
    }
    saveCart(cart);
  }
}

// Open / Close Cart Panel
export function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const panel = document.getElementById('cart-drawer-panel');
  if (drawer && panel) {
    drawer.classList.remove('pointer-events-none', 'opacity-0');
    panel.classList.remove('translate-x-full');
  }
}

export function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const panel = document.getElementById('cart-drawer-panel');
  if (drawer && panel) {
    drawer.classList.add('pointer-events-none', 'opacity-0');
    panel.classList.add('translate-x-full');
  }
}

// Render dynamic cart drawer contents
export function renderCart() {
  const cart = getCart();
  const container = document.getElementById('cart-items-container');
  const badgeCounts = document.querySelectorAll('.shopping-bag-count');
  
  // Calculate total items count
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  
  // Update badge count in navbar
  badgeCounts.forEach(badge => {
    badge.textContent = `(${totalQty})`;
  });

  const cartTotalQtyEl = document.getElementById('cart-total-qty');
  if (cartTotalQtyEl) cartTotalQtyEl.textContent = totalQty;

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center py-20 text-center gap-4">
        <span class="material-symbols-outlined text-on-surface-variant/40 text-5xl font-light">shopping_bag</span>
        <div>
          <p class="font-headline text-lg text-on-surface">Your bag is empty</p>
          <p class="text-sm text-on-surface-variant/60 mt-1 max-w-[240px]">Explore our artisanal scents to light up your space.</p>
        </div>
        <a href="/shop.html" class="mt-4 px-6 py-2 border border-outline text-xs uppercase tracking-widest hover:bg-on-surface hover:text-on-primary transition-all">Shop Collections</a>
      </div>
    `;
    const subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) subtotalEl.textContent = '₹0';
    const noticeEl = document.getElementById('cart-wholesale-notice');
    if (noticeEl) noticeEl.classList.add('hidden');
    return;
  }

  let cartSubtotal = 0;
  let hasDiscountApplied = false;
  let itemsHtml = '';

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    // Apply the wholesale volume pricing model
    const unitPrice = getProductPriceForQty(product, item.qty);
    const lineTotal = unitPrice * item.qty;
    cartSubtotal += lineTotal;

    const isDiscounted = unitPrice < product.retailPrice;
    if (isDiscounted) hasDiscountApplied = true;

    itemsHtml += `
      <div class="flex gap-5 group items-start">
        <!-- Item Thumbnail -->
        <div class="w-24 h-28 relative bg-surface-container overflow-hidden rounded-sm flex-shrink-0">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-1 border border-outline-variant/0 group-hover:border-outline-variant/30 transition-colors duration-300 pointer-events-none"></div>
        </div>
        
        <!-- Item Details -->
        <div class="flex-1 flex flex-col justify-between min-h-[112px] py-1">
          <div>
            <div class="flex justify-between items-start gap-2">
              <h3 class="font-headline text-base text-on-surface leading-tight">${item.name}</h3>
              <button class="remove-cart-item text-on-surface-variant/50 hover:text-error transition-colors" data-id="${item.id}" data-scent="${item.scent}">
                <span class="material-symbols-outlined text-lg">delete</span>
              </button>
            </div>
            <p class="text-[11px] text-on-surface-variant uppercase tracking-widest mt-1">${item.scent} · ${item.volume}</p>
          </div>
          
          <div class="flex justify-between items-center mt-3">
            <!-- Counter -->
            <div class="flex items-center gap-3 bg-surface-container-low px-3 py-1.5 rounded-sm border border-outline-variant/20">
              <button class="decrease-qty-btn text-on-surface-variant hover:text-primary transition-colors flex items-center" data-id="${item.id}" data-scent="${item.scent}">
                <span class="material-symbols-outlined text-[14px]">remove</span>
              </button>
              <span class="text-xs font-semibold text-on-surface min-w-[12px] text-center">${item.qty}</span>
              <button class="increase-qty-btn text-on-surface-variant hover:text-primary transition-colors flex items-center" data-id="${item.id}" data-scent="${item.scent}">
                <span class="material-symbols-outlined text-[14px]">add</span>
              </button>
            </div>
            
            <!-- Price Display -->
            <div class="text-right">
              ${isDiscounted ? `
                <span class="text-[10px] line-through text-on-surface-variant/40 mr-1">₹${product.retailPrice * item.qty}</span>
                <span class="text-sm font-semibold text-[#735c00]">₹${lineTotal}</span>
              ` : `
                <span class="text-sm font-semibold text-on-surface">₹${lineTotal}</span>
              `}
              ${item.qty >= 10 ? `<p class="text-[9px] text-[#735c00] font-semibold mt-0.5">Bulk Price Active</p>` : ''}
            </div>
          </div>
        </div>
      </div>
      <div class="w-full h-px bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent my-1"></div>
    `;
  });

  container.innerHTML = itemsHtml;

  // Render Subtotal
  const subtotalEl = document.getElementById('cart-subtotal');
  if (subtotalEl) subtotalEl.textContent = `₹${cartSubtotal}`;

  // Toggle Bulk Notice
  const noticeEl = document.getElementById('cart-wholesale-notice');
  if (noticeEl) {
    if (hasDiscountApplied) {
      noticeEl.classList.remove('hidden');
    } else {
      noticeEl.classList.add('hidden');
    }
  }

  // Setup action listeners on cart elements
  container.querySelectorAll('.increase-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const scent = btn.dataset.scent;
      const item = cart.find(x => x.id === id && x.scent === scent);
      if (item) updateCartQty(id, scent, item.qty + 1);
    });
  });

  container.querySelectorAll('.decrease-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const scent = btn.dataset.scent;
      const item = cart.find(x => x.id === id && x.scent === scent);
      if (item) updateCartQty(id, scent, item.qty - 1);
    });
  });

  container.querySelectorAll('.remove-cart-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const scent = btn.dataset.scent;
      updateCartQty(id, scent, 0);
    });
  });
}

// Navigation & Hamburger Menu setup
function initNavigation() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  
  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
      const icon = hamburgerBtn.querySelector('span');
      if (icon) {
        icon.textContent = mobileNav.classList.contains('hidden') ? 'menu' : 'close';
      }
    });
  }

  // Dynamic cart button bindings on headers
  const cartToggleBtns = document.querySelectorAll('.cart-toggle-btn');
  cartToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });
}

// Initialize Cart Drawer Event Handlers
function initCartDrawer() {
  const closeBtn = document.getElementById('close-cart-btn');
  const drawer = document.getElementById('cart-drawer');
  const checkoutBtn = document.getElementById('checkout-btn');
  const giftCheckbox = document.getElementById('gift-box-checkbox');
  const giftMessage = document.getElementById('gift-message');
  const giftBgHighlight = document.getElementById('gift-bg-highlight');

  if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
  
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeCartDrawer();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      // Save gifting settings
      if (giftCheckbox) {
        localStorage.setItem('nikhaus_gift_wrap', giftCheckbox.checked ? 'true' : 'false');
        localStorage.setItem('nikhaus_gift_message', giftMessage ? giftMessage.value : '');
      }
      window.location.href = '/checkout.html';
    });
  }

  // Gift checkbox handler
  if (giftCheckbox && giftMessage) {
    giftCheckbox.addEventListener('change', () => {
      if (giftCheckbox.checked) {
        giftMessage.style.display = 'block';
        if (giftBgHighlight) giftBgHighlight.style.opacity = '1';
      } else {
        giftMessage.style.display = 'none';
        if (giftBgHighlight) giftBgHighlight.style.opacity = '0';
      }
    });
  }
}

// Initialize search modal logic
function initSearchModal() {
  const openSearchBtns = document.querySelectorAll('.open-search-btn');
  const closeSearchBtn = document.getElementById('close-search-btn');
  const searchModal = document.getElementById('search-modal');
  const searchPanel = document.getElementById('search-panel');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  openSearchBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (searchModal && searchPanel && searchInput) {
        searchModal.classList.remove('pointer-events-none', 'opacity-0');
        searchPanel.classList.remove('-translate-y-8');
        searchInput.focus();
      }
    });
  });

  const closeSearch = () => {
    if (searchModal && searchPanel) {
      searchModal.classList.add('pointer-events-none', 'opacity-0');
      searchPanel.classList.add('-translate-y-8');
      if (searchInput) searchInput.value = '';
    }
  };

  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }

  // Handle typing search
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      
      if (!query) {
        searchResults.innerHTML = `<p class="text-sm text-on-surface-variant/60 text-center py-6">Type to begin searching the Nikhaus Atelier...</p>`;
        return;
      }

      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.scents.some(s => s.toLowerCase().includes(query)) ||
        p.description.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        searchResults.innerHTML = `<p class="text-sm text-on-surface-variant/60 text-center py-6">No matching candles found for "${searchInput.value}"</p>`;
        return;
      }

      searchResults.innerHTML = filtered.map(item => `
        <a href="/shop.html?search=${encodeURIComponent(item.name)}" class="flex gap-4 p-2 hover:bg-surface-container rounded-sm transition-colors items-center group">
          <img src="${item.image}" alt="${item.name}" class="w-12 h-14 object-cover rounded-sm" />
          <div class="flex-grow">
            <h4 class="font-headline text-sm text-on-surface">${item.name}</h4>
            <p class="text-[10px] text-on-surface-variant/70 uppercase tracking-wider">${item.category} · ${item.scents[0]}</p>
          </div>
          <span class="text-sm font-semibold text-on-surface">₹${item.retailPrice}</span>
        </a>
      `).join('');
    });
  }
}

// Scroll animations handler using IntersectionObserver
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, {
      threshold: 0.15
    });

    elements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    elements.forEach(el => el.classList.add('active'));
  }
}

// Quick Shop button actions
function initQuickShop() {
  document.body.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('quick-shop-btn')) {
      const id = parseInt(e.target.dataset.id);
      const scent = e.target.dataset.scent || '';
      addToCart(id, 1, scent);
    }
  });
}
