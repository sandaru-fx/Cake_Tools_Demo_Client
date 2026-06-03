/* ========================================
   CAKE TOOLS — Main JS
   Navigation, Search, Shared Utilities
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSearch();
  initScrollEffects();
  initBackToTop();
  setActiveNavLink();
  initLiveChat();
});

/* ─── Live Chat Widget ────────────────────────────── */
function initLiveChat() {
  const chatWidget = document.createElement('div');
  chatWidget.className = 'live-chat-widget';
  chatWidget.innerHTML = `
    <div class="chat-toggle" id="chatToggle" style="position: fixed; bottom: 20px; right: 20px; width: 60px; height: 60px; background: var(--color-primary); border-radius: 50%; box-shadow: 0 4px 12px rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 1000; transition: transform 0.3s ease;">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    </div>
    <div class="chat-window" id="chatWindow" style="position: fixed; bottom: 90px; right: 20px; width: 320px; background: white; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.2); z-index: 1000; display: none; flex-direction: column; overflow: hidden; transform-origin: bottom right; animation: chatPop 0.3s ease-out;">
      <div class="chat-header" style="background: var(--color-primary); color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 32px; height: 32px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">👨‍🍳</div>
          <div>
            <h5 style="margin: 0; font-size: 1rem; color: white;">Baking Expert</h5>
            <span style="font-size: 0.75rem; opacity: 0.8;">Typically replies in minutes</span>
          </div>
        </div>
        <button id="chatClose" style="background: none; border: none; color: white; cursor: pointer; padding: 5px;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
      </div>
      <div class="chat-body" style="padding: 20px; height: 250px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; background: #fdfbfb;">
        <div class="chat-msg received" style="background: white; border: 1px solid #eee; padding: 10px 15px; border-radius: 12px 12px 12px 0; align-self: flex-start; max-width: 85%; font-size: 0.9rem; color: var(--color-text); box-shadow: 0 2px 5px rgba(0,0,0,0.02);">
          Hello there! 👋 Welcome to CakeTools. Let me know if you need any help finding the perfect tools for your next masterpiece!
        </div>
      </div>
      <div class="chat-footer" style="padding: 15px; border-top: 1px solid #eee; background: white; display: flex; gap: 10px;">
        <input type="text" placeholder="Type a message..." style="flex: 1; padding: 10px 15px; border: 1px solid #ddd; border-radius: 20px; outline: none; font-size: 0.9rem;">
        <button style="background: var(--color-primary); color: white; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button>
      </div>
    </div>
    <style>
      @keyframes chatPop {
        from { opacity: 0; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1); }
      }
      #chatToggle:hover { transform: scale(1.05) !important; }
    </style>
  `;
  document.body.appendChild(chatWidget);

  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');

  chatToggle.addEventListener('click', () => {
    chatWindow.style.display = chatWindow.style.display === 'none' ? 'flex' : 'none';
  });

  chatClose.addEventListener('click', () => {
    chatWindow.style.display = 'none';
  });
}

/* ─── Navigation ────────────────────────────────── */
function initNavigation() {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.nav-overlay');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    if (overlay) {
      overlay.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ─── Search ────────────────────────────────────── */
function initSearch() {
  const searchBar = document.querySelector('.search-bar');
  const searchDropdown = document.querySelector('.search-dropdown');

  if (!searchBar || !searchDropdown) return;

  let debounceTimer;

  searchBar.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = e.target.value.trim();
      if (query.length >= 2) {
        showSearchResults(query, searchDropdown);
      } else {
        searchDropdown.classList.remove('active');
      }
    }, 250);
  });

  searchBar.addEventListener('focus', () => {
    const query = searchBar.value.trim();
    if (query.length >= 2) {
      showSearchResults(query, searchDropdown);
    }
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
      searchDropdown.classList.remove('active');
    }
  });

  // Handle Enter key
  searchBar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchBar.value.trim();
      if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
      }
    }
  });
}

function showSearchResults(query, dropdown) {
  if (typeof searchProducts !== 'function') return;

  const results = searchProducts(query).slice(0, 6);

  if (results.length === 0) {
    dropdown.innerHTML = `
      <div class="search-dropdown-empty">
        <p>😔 No products found for "<strong>${escapeHtml(query)}</strong>"</p>
        <p style="margin-top: 8px; font-size: 12px;">Try different keywords</p>
      </div>
    `;
  } else {
    dropdown.innerHTML = results.map(product => {
      const cat = getCategoryById(product.category);
      return `
        <a href="product-detail.html?id=${product.id}" class="search-dropdown-item">
          <div class="item-emoji" style="background: transparent; padding: 0;">
            <img src="${product.image || (cat ? cat.image : 'assets/images/placeholder.png')}" alt="" style="width:100%; height:100%; object-fit:cover; border-radius: var(--radius-sm);">
          </div>
          <div class="item-info">
            <h4>${highlightMatch(product.name, query)}</h4>
            <p>${cat ? cat.name : ''} · ${formatPrice(product.price)}</p>
          </div>
        </a>
      `;
    }).join('');
  }

  dropdown.classList.add('active');
}

function highlightMatch(text, query) {
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return text.replace(regex, '<mark style="background: var(--color-primary-lighter); color: var(--color-primary-dark); padding: 1px 2px; border-radius: 2px;">$1</mark>');
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ─── Scroll Effects ────────────────────────────── */
function initScrollEffects() {
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }
}

/* ─── Back to Top ───────────────────────────────── */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── Active Nav Link ───────────────────────────── */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ─── Toast Notification ────────────────────────── */
function showToast(message, icon = '✅') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${message}</span>
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ─── Product Card Renderer ─────────────────────── */
function renderProductCard(product, delay = 0) {
  const cat = getCategoryById(product.category);
  const discount = product.originalPrice ? getDiscountPercent(product.originalPrice, product.price) : 0;
  const badgeClass = product.badge ?
    (product.badge === 'Trending' ? 'trending' :
    product.badge === 'Premium' ? 'premium' :
    product.badge === 'Eco-Friendly' ? 'eco' : '') : '';

  return `
    <a href="product-detail.html?id=${product.id}" class="product-card reveal" style="transition-delay: ${delay}ms;">
      <div class="product-card-image">
        <img src="${product.image || (cat ? cat.image : 'assets/images/placeholder.png')}" alt="${product.name}" class="product-real-image">
        ${product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${cat ? cat.name : ''}</div>
        <h3 class="product-card-title">${product.name}</h3>
        <div class="product-card-rating">
          ${renderStars(product.rating)}
          <span class="rating-text">${product.rating} (${product.reviews})</span>
        </div>
        <div class="product-card-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
          ${discount > 0 ? `<span class="price-discount">-${discount}%</span>` : ''}
        </div>
      </div>
    </a>
  `;
}

/* ─── Shared Header HTML ────────────────────────── */
function getHeaderHTML() {
  return `
    <header class="header" id="header">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <div class="logo-icon">🎂</div>
          <span>CakeTools</span>
        </a>

        <nav class="nav-links" id="navLinks">
          <a href="index.html">Home</a>
          <a href="products.html">Products</a>
          <a href="categories.html">Categories</a>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
          <div class="search-wrapper mobile-search">
            <input type="text" class="search-bar" id="searchBar" placeholder="Search cake tools..." autocomplete="off">
            <span class="search-icon">🔍</span>
            <div class="search-dropdown" id="searchDropdown"></div>
          </div>
        </nav>

        <div class="header-right">
          <div class="search-wrapper desktop-search">
            <input type="text" class="search-bar" id="searchBarDesktop" placeholder="Search cake tools..." autocomplete="off">
            <span class="search-icon">🔍</span>
            <div class="search-dropdown" id="searchDropdownDesktop"></div>
          </div>
          <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
    <div class="nav-overlay" id="navOverlay"></div>
  `;
}

/* ─── Shared Footer HTML ────────────────────────── */
function getFooterHTML() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo">
              <div class="logo-icon">🎂</div>
              <span>CakeTools</span>
            </a>
            <p>Your one-stop shop for premium cake decorating tools and supplies. Helping bakers create stunning masterpieces since 2020.</p>
            <div class="footer-social">
              <a href="#" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
              <a href="#" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="#" aria-label="Pinterest"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg></a>
              <a href="#" aria-label="YouTube"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg></a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="products.html">All Products</a></li>
              <li><a href="categories.html">Categories</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="products.html?category=piping-tips">Piping Tips</a></li>
              <li><a href="products.html?category=fondant-tools">Fondant Tools</a></li>
              <li><a href="products.html?category=cake-molds">Cake Molds</a></li>
              <li><a href="products.html?category=decorating-supplies">Decorating</a></li>
              <li><a href="products.html?category=baking-essentials">Baking</a></li>
              <li><a href="products.html?category=packaging-display">Packaging</a></li>
            </ul>
          </div>

          <div class="footer-col footer-newsletter">
            <h4>Newsletter</h4>
            <p style="color: rgba(255,255,255,0.6); font-size: 0.875rem; margin-bottom: 1rem;">Get the latest updates on new tools and exclusive offers!</p>
            <input type="email" class="form-input" placeholder="Your email address">
            <button class="btn btn-primary" style="width: 100%;">Subscribe ✨</button>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2024 CakeTools. All rights reserved. Made with 🎂 and ❤️</p>
          <p>
            <a href="#" style="color: rgba(255,255,255,0.5);">Privacy Policy</a> ·
            <a href="#" style="color: rgba(255,255,255,0.5);">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>

    <button class="back-to-top" id="backToTop" aria-label="Back to top">↑</button>
  `;
}
