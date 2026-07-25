import { products, getProductPriceForQty } from './products.js';
import { getCart, saveCart } from './app.js';

document.addEventListener('DOMContentLoaded', () => {
  const cart = getCart();
  if (cart.length === 0 && !window.location.hash.includes('success')) {
    // Redirect to shop if cart is empty
    window.location.href = '/shop.html';
    return;
  }

  // State
  let discountPercent = 0;
  let shippingCost = 0; // Default Standard: Free
  const isGiftWrap = localStorage.getItem('nikhaus_gift_wrap') === 'true';
  const giftWrapFee = isGiftWrap ? 150 : 0; // ₹150 for luxury box wrapping

  // Initialize Elements
  renderCheckoutSummary();
  initCheckoutSteps();
  initDiscountCode();
  
  // Calculate initially
  calculateTotals();

  // Helper: Format price
  function formatPrice(val) {
    return `₹${Math.round(val)}`;
  }

  // Render Cart Items list on checkout sidebar
  function renderCheckoutSummary() {
    const container = document.getElementById('checkout-items-list');
    if (!container) return;

    let itemsHtml = '';
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return;

      const unitPrice = getProductPriceForQty(product, item.qty);
      const lineTotal = unitPrice * item.qty;

      itemsHtml += `
        <div class="flex items-center gap-4 mb-6 group">
          <div class="relative w-16 h-20 rounded-sm overflow-hidden flex-shrink-0 bg-surface border border-outline-variant/20">
            <img class="w-full h-full object-cover" src="${item.image}" alt="${item.name}" />
            <div class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-on-surface text-on-primary rounded-full flex items-center justify-center text-[10px] font-bold shadow-md z-10">${item.qty}</div>
          </div>
          <div class="flex-grow">
            <h3 class="text-sm font-headline text-on-surface leading-tight font-semibold">${item.name}</h3>
            <p class="text-[10px] text-on-surface-variant/80 uppercase tracking-widest mt-1">${item.scent} · ${item.volume}</p>
          </div>
          <div class="text-sm font-semibold text-on-surface">
            ₹${lineTotal}
          </div>
        </div>
      `;
    });

    container.innerHTML = itemsHtml;
  }

  // Checkout Steps logic: Tab switching
  function initCheckoutSteps() {
    const steps = ['info', 'shipping', 'payment', 'success'];
    let currentStepIndex = 0;

    const btnToShipping = document.getElementById('btn-to-shipping');
    const btnToPayment = document.getElementById('btn-to-payment');
    const btnPlaceOrder = document.getElementById('btn-place-order');

    const viewInfo = document.getElementById('step-info');
    const viewShipping = document.getElementById('step-shipping');
    const viewPayment = document.getElementById('step-payment');
    const viewSuccess = document.getElementById('step-success');

    const summaryPanel = document.getElementById('checkout-summary-panel');

    // Breadcrumbs
    const tabInfo = document.getElementById('breadcrumb-info');
    const tabShipping = document.getElementById('breadcrumb-shipping');
    const tabPayment = document.getElementById('breadcrumb-payment');

    // Validate Input Fields in Information Step
    function validateInfoStep() {
      const email = document.getElementById('email').value.trim();
      const firstName = document.getElementById('firstName').value.trim();
      const lastName = document.getElementById('lastName').value.trim();
      const address = document.getElementById('address').value.trim();
      const city = document.getElementById('city').value.trim();
      const zip = document.getElementById('zip').value.trim();
      const phone = document.getElementById('phone').value.trim();

      if (!email || !firstName || !lastName || !address || !city || !zip || !phone) {
        alert("Please fill in all required contact and shipping details.");
        return false;
      }
      return true;
    }

    if (btnToShipping) {
      btnToShipping.addEventListener('click', (e) => {
        e.preventDefault();
        if (validateInfoStep()) {
          // Display shipping details summary
          const emailSummary = document.getElementById('summary-email');
          const addressSummary = document.getElementById('summary-address');
          
          if (emailSummary) emailSummary.textContent = document.getElementById('email').value;
          if (addressSummary) {
            const addr = `${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('zip').value}`;
            addressSummary.textContent = addr;
          }

          // Transition
          viewInfo.classList.add('hidden');
          viewShipping.classList.remove('hidden');
          
          tabInfo.classList.remove('text-primary', 'font-bold');
          tabInfo.classList.add('opacity-60');
          tabShipping.classList.add('text-primary', 'font-bold');
          tabShipping.classList.remove('opacity-50');

          currentStepIndex = 1;
          window.scrollTo(0, 0);
        }
      });
    }

    if (btnToPayment) {
      btnToPayment.addEventListener('click', (e) => {
        e.preventDefault();
        // Check selected shipping method
        const expressShipping = document.getElementById('shipping-express').checked;
        shippingCost = expressShipping ? 150 : 0;
        
        // Update summary display
        const methodSummary = document.getElementById('summary-shipping-method');
        if (methodSummary) methodSummary.textContent = expressShipping ? "Express Delivery (₹150)" : "Standard Delivery (Free)";

        // Recalculate
        calculateTotals();

        // Transition
        viewShipping.classList.add('hidden');
        viewPayment.classList.remove('hidden');

        tabShipping.classList.remove('text-primary', 'font-bold');
        tabShipping.classList.add('opacity-60');
        tabPayment.classList.add('text-primary', 'font-bold');
        tabPayment.classList.remove('opacity-50');

        currentStepIndex = 2;
        window.scrollTo(0, 0);
      });
    }

    if (btnPlaceOrder) {
      btnPlaceOrder.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Validate Payment inputs
        const cardNumber = document.getElementById('card-number').value.trim();
        const cardExpiry = document.getElementById('card-expiry').value.trim();
        const cardCvv = document.getElementById('card-cvv').value.trim();

        if (!cardNumber || !cardExpiry || !cardCvv) {
          alert("Please fill in all credit card payment fields.");
          return;
        }

        // Complete Checkout Process
        // Clear cart
        saveCart([]);
        localStorage.removeItem('nikhaus_gift_wrap');
        localStorage.removeItem('nikhaus_gift_message');

        // Generate Random Order ID
        const orderId = `NK-${Math.floor(100000 + Math.random() * 900000)}`;
        const successOrderId = document.getElementById('success-order-id');
        if (successOrderId) successOrderId.textContent = orderId;

        // Hide summary panel and breadcrumbs
        if (summaryPanel) summaryPanel.classList.add('hidden');
        const breadcrumbs = document.querySelector('nav');
        if (breadcrumbs) breadcrumbs.classList.add('hidden');
        const headerTitle = document.querySelector('h1.text-headline-lg');
        if (headerTitle) headerTitle.classList.add('hidden');

        // Transition
        viewPayment.classList.add('hidden');
        viewSuccess.classList.remove('hidden');

        currentStepIndex = 3;
        window.scrollTo(0, 0);
      });
    }

    // Return triggers
    const returnToBagBtns = document.querySelectorAll('.return-to-bag');
    returnToBagBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (currentStepIndex === 0) {
          window.location.href = '/shop.html';
        } else if (currentStepIndex === 1) {
          viewShipping.classList.add('hidden');
          viewInfo.classList.remove('hidden');
          
          tabShipping.classList.remove('text-primary', 'font-bold');
          tabShipping.classList.add('opacity-50');
          tabInfo.classList.add('text-primary', 'font-bold');
          tabInfo.classList.remove('opacity-60');
          
          currentStepIndex = 0;
        } else if (currentStepIndex === 2) {
          viewPayment.classList.add('hidden');
          viewShipping.classList.remove('hidden');
          
          tabPayment.classList.remove('text-primary', 'font-bold');
          tabPayment.classList.add('opacity-50');
          tabShipping.classList.add('text-primary', 'font-bold');
          tabShipping.classList.remove('opacity-60');
          
          currentStepIndex = 1;
        }
        window.scrollTo(0, 0);
      });
    });
  }

  // Totals and Discount Code calculation logic
  function calculateTotals() {
    // 1. Calculate Base Subtotal
    let subtotal = 0;
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (product) {
        const unitPrice = getProductPriceForQty(product, item.qty);
        subtotal += unitPrice * item.qty;
      }
    });

    // 2. Coupon Discount Calculation
    const discount = subtotal * (discountPercent / 100);

    // 3. GST Calculation (18% in India for handmade luxury candles)
    const taxableAmount = subtotal - discount;
    const gst = taxableAmount * 0.18;

    // 4. Grand Total Calculation
    const grandTotal = taxableAmount + gst + shippingCost + giftWrapFee;

    // Render Display Elements
    const subtotalEl = document.getElementById('summary-subtotal');
    const discountRow = document.getElementById('summary-discount-row');
    const discountEl = document.getElementById('summary-discount');
    const gstEl = document.getElementById('summary-gst');
    const shippingEl = document.getElementById('summary-shipping');
    const giftWrapRow = document.getElementById('summary-giftwrap-row');
    const giftWrapEl = document.getElementById('summary-giftwrap');
    const grandTotalEl = document.getElementById('summary-grandtotal');

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (gstEl) gstEl.textContent = formatPrice(gst);
    
    if (discountRow && discountEl) {
      if (discountPercent > 0) {
        discountRow.classList.remove('hidden');
        discountEl.textContent = `- ${formatPrice(discount)}`;
      } else {
        discountRow.classList.add('hidden');
      }
    }

    if (shippingEl) {
      shippingEl.textContent = shippingCost > 0 ? formatPrice(shippingCost) : 'Free';
    }

    if (giftWrapRow && giftWrapEl) {
      if (isGiftWrap) {
        giftWrapRow.classList.remove('hidden');
        giftWrapEl.textContent = formatPrice(giftWrapFee);
      } else {
        giftWrapRow.classList.add('hidden');
      }
    }

    if (grandTotalEl) grandTotalEl.textContent = formatPrice(grandTotal);
  }

  // Handle Coupon code inputs
  function initDiscountCode() {
    const applyBtn = document.getElementById('apply-discount-btn');
    const input = document.getElementById('discount');

    if (applyBtn && input) {
      applyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const code = input.value.trim().toUpperCase();

        if (code === 'NIKHAUS10' || code === 'WELCOME' || code === 'ATELIER') {
          discountPercent = 10;
          alert("Success! 10% coupon code applied to your order.");
          input.value = '';
          calculateTotals();
        } else if (code) {
          alert("Invalid coupon code. Please try NIKHAUS10.");
        }
      });
    }
  }
});
