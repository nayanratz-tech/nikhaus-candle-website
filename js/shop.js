import { products, getProductPriceForQty } from './products.js';
import { addToCart } from './app.js';

document.addEventListener('DOMContentLoaded', () => {
  // Read query params for category or search filters
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'All';
  let searchQuery = params.get('search') || '';

  // DOM Elements
  const productsGrid = document.getElementById('shop-products-grid');
  const categoryFilters = document.querySelectorAll('.category-filter-btn');
  const sortSelect = document.getElementById('sort-select');
  const resultsCount = document.getElementById('results-count');

  // Filter bindings
  categoryFilters.forEach(btn => {
    // Highlight initial active
    if (btn.dataset.category === activeCategory) {
      highlightActiveBtn(btn);
    }

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      activeCategory = btn.dataset.category;
      highlightActiveBtn(btn);
      searchQuery = ''; // Clear search when switching categories
      renderShop();
    });
  });

  // Sort binding
  if (sortSelect) {
    sortSelect.addEventListener('change', renderShop);
  }

  // Initial render
  renderShop();

  function highlightActiveBtn(activeBtn) {
    categoryFilters.forEach(btn => {
      btn.classList.remove('text-primary', 'border-primary', 'font-bold');
      btn.classList.add('text-on-surface-variant', 'border-transparent');
    });
    activeBtn.classList.add('text-primary', 'border-primary', 'font-bold');
    activeBtn.classList.remove('text-on-surface-variant', 'border-transparent');
  }

  function renderShop() {
    if (!productsGrid) return;

    let filtered = [...products];

    // Category Filter
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    // Search Query Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
      
      // Clear query after filtering once so page can be navigated freely
      const titleEl = document.getElementById('shop-title');
      if (titleEl) titleEl.textContent = `Search Results for "${searchQuery}"`;
    } else {
      const titleEl = document.getElementById('shop-title');
      if (titleEl && activeCategory !== 'All') titleEl.textContent = `${activeCategory} Collection`;
      else if (titleEl) titleEl.textContent = 'The Collections';
    }

    // Sort Sorting
    const sortVal = sortSelect ? sortSelect.value : 'default';
    if (sortVal === 'price-low') {
      filtered.sort((a, b) => a.retailPrice - b.retailPrice);
    } else if (sortVal === 'price-high') {
      filtered.sort((a, b) => b.retailPrice - a.retailPrice);
    } else if (sortVal === 'alpha') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Update count
    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} products`;
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="col-span-full py-20 text-center flex flex-col items-center gap-4">
          <span class="material-symbols-outlined text-4xl text-on-surface-variant/40">sentiment_dissatisfied</span>
          <p class="text-on-surface-variant">No products found. Please try adjusting your filters.</p>
        </div>
      `;
      return;
    }

    productsGrid.innerHTML = filtered.map(product => {
      // Scent selection dropdown if multiple scents exist
      const hasMultipleScents = product.scents && product.scents.length > 1;
      let scentSelectorHtml = '';
      
      if (hasMultipleScents) {
        scentSelectorHtml = `
          <select class="scent-select-${product.id} text-xs font-label uppercase tracking-widest bg-transparent border border-outline-variant/30 px-3 py-1.5 focus:outline-none rounded-sm cursor-pointer">
            ${product.scents.map(s => `<option value="${s}">${s}</option>`).join('')}
          </select>
        `;
      } else {
        scentSelectorHtml = `<span class="text-xs text-on-surface-variant font-light italic">${product.scents[0] || 'Unscented'}</span>`;
      }

      // Wholesale tiers info overlay
      const hasTiers = product.tiers && product.tiers.length > 1;
      let tiersTooltipHtml = '';
      
      if (hasTiers) {
        // Build tier details
        const tierText = product.tiers.map(t => {
          if (t.minQty === 1) return '';
          return `<li>${t.minQty}+ pieces: <span class="font-semibold text-primary">₹${t.price}</span></li>`;
        }).join('');

        tiersTooltipHtml = `
          <div class="relative group/tier ml-2 inline-block">
            <span class="material-symbols-outlined text-xs text-primary cursor-help font-semibold align-middle">info</span>
            <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-surface border border-outline-variant rounded-sm shadow-xl opacity-0 pointer-events-none group-hover/tier:opacity-100 transition-opacity z-10 text-[10px] text-on-surface text-left">
              <p class="font-bold border-b border-outline-variant/30 pb-1 mb-1.5 uppercase tracking-wider text-primary">Wholesale Pricing</p>
              <ul class="space-y-1">
                <li>Retail (1+ pcs): <span>₹${product.retailPrice}</span></li>
                ${tierText}
              </ul>
            </div>
          </div>
        `;
      }

      return `
        <div class="group/card flex flex-col justify-between gap-4 cursor-pointer bg-surface border border-transparent hover:border-outline-variant/20 p-4 transition-all duration-300 rounded-sm">
          <div>
            <!-- Image Area -->
            <div class="relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden rounded-sm">
              <img alt="${product.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" src="${product.image}"/>
              <div class="absolute inset-0 border border-transparent group-hover/card:border-primary/20 transition-colors duration-500 m-3 rounded-sm pointer-events-none"></div>
              
              <!-- Quick Add overlay (desktop only) -->
              <div class="absolute inset-0 bg-inverse-surface/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 backdrop-blur-[1px] hidden md:flex">
                <button class="add-to-bag-btn px-6 py-3 bg-inverse-surface text-inverse-on-surface text-xs font-label uppercase tracking-widest rounded-sm hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-lg" data-id="${product.id}">
                  Add to Bag
                </button>
              </div>
              
              <!-- Badges -->
              <div class="absolute top-3 left-3 flex flex-col gap-1.5">
                ${product.retailPrice >= 350 ? `<span class="px-2.5 py-0.5 bg-surface/90 backdrop-blur-md text-[9px] font-label font-bold uppercase tracking-wider text-primary rounded-full border border-outline-variant/30 shadow-sm">Premium</span>` : ''}
                ${hasTiers ? `<span class="px-2.5 py-0.5 bg-primary/10 backdrop-blur-md text-[9px] font-label font-bold uppercase tracking-wider text-primary rounded-full border border-primary/20 shadow-sm">Bulk Pricing</span>` : ''}
              </div>
            </div>

            <!-- Details -->
            <div class="flex flex-col gap-2 mt-4">
              <div class="flex justify-between items-baseline gap-2">
                <h3 class="font-headline text-lg text-on-surface leading-tight font-bold">${product.name}</h3>
                <div class="flex-shrink-0 text-right">
                  <span class="text-sm font-semibold text-on-surface">₹${product.retailPrice}</span>
                  ${tiersTooltipHtml}
                </div>
              </div>
              <p class="text-xs text-on-surface-variant leading-relaxed line-clamp-2 mt-1">${product.description}</p>
            </div>
          </div>

          <!-- Select options and mobile add button -->
          <div class="mt-4 flex flex-col gap-3">
            <div class="flex justify-between items-center gap-2 border-t border-outline-variant/10 pt-3">
              <span class="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">Scent Profile</span>
              ${scentSelectorHtml}
            </div>

            <!-- Mobile Add to Bag Button (visible on sm screen sizes) -->
            <button class="add-to-bag-btn w-full md:hidden py-3 bg-on-surface text-on-primary text-xs font-label uppercase tracking-widest rounded-sm hover:bg-primary transition-colors flex items-center justify-center gap-2" data-id="${product.id}">
              <span class="material-symbols-outlined text-sm font-light">shopping_bag</span> Add to Bag
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Re-bind Action listeners for Add to Bag buttons in grid
    productsGrid.querySelectorAll('.add-to-bag-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Avoid triggering card links
        const id = parseInt(btn.dataset.id);
        
        // Find scent select value if exists
        const select = document.querySelector(`.scent-select-${id}`);
        const scent = select ? select.value : '';

        addToCart(id, 1, scent);
      });
    });
  }
});
