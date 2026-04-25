class ProductActions {
  constructor() {
    this.favoriteItems = this.loadFavorites();
    this.cartItems = this.loadCart();
    this.favoritesCounter = document.querySelector('.favorites-counter');
    this.cartCounter = document.querySelector('.cart-counter');
    this.init();
    this.updateCounters();
    this.syncFavoriteButtons();
  }

  init() {
    document.addEventListener('click', (e) => {
      const cartBtn = e.target.closest('.add-to-cart-btn');
      const favBtn = e.target.closest('.favorite-btn');
      const removeBtn = e.target.closest('.remove-btn');

      if (cartBtn) this.handleAddToCart(cartBtn);
      if (favBtn) this.handleToggleFavorite(favBtn);
      if (removeBtn) this.removeCartItem(removeBtn);
    });

    document.addEventListener('input', (e) => {
      if (e.target.classList.contains('quantity-input')) {
        this.updateCartTotals();
      }
    });
  }

  handleAddToCart(btn) {
    const card = btn.closest('.product-card, .favorite-item');
    if (!card) return;
    const name = card.querySelector('h3, h2')?.textContent?.trim() || 'Товар';
    const priceText = card.querySelector('.price, .favorite-price')?.textContent || '0';
    const price = this.parsePrice(priceText);

    this.cartItems.push({ name, price });
    this.saveCart();
    this.updateCounters();
    this.renderCartPage();
    this.showNotification('Товар добавлен в корзину', 'success');
  }

  handleToggleFavorite(btn) {
    const card = btn.closest('.product-card');
    const name = card.querySelector('h3')?.textContent?.trim();
    if (!name) return;

    if (this.favoriteItems.has(name)) {
      this.favoriteItems.delete(name);
      btn.classList.remove('active');
    } else {
      this.favoriteItems.add(name);
      btn.classList.add('active');
    }

    this.saveFavorites();
    this.updateCounters();
  }

  removeCartItem(btn) {
    const row = btn.closest('.cart-item');
    const index = Number(row.dataset.index);
    this.cartItems.splice(index, 1);
    this.saveCart();
    this.renderCartPage();
    this.updateCounters();
  }

  renderCartPage() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    const empty = document.getElementById('empty-cart');
    const summary = document.getElementById('cart-summary');

    if (!this.cartItems.length) {
      container.innerHTML = '';
      if (empty) empty.style.display = 'block';
      if (summary) summary.style.display = 'none';
      return;
    }

    if (empty) empty.style.display = 'none';
    if (summary) summary.style.display = 'block';

    container.innerHTML = this.cartItems.map((item, index) => `
      <div class="cart-item" data-index="${index}">
        <div>${item.name}</div>
        <div class="item-price">${item.price} ₸</div>
        <div><input class="quantity-input" type="number" min="1" value="1"></div>
        <div class="item-subtotal">${item.price} ₸</div>
        <div><button class="remove-btn">Удалить</button></div>
      </div>
    `).join('');

    this.updateCartTotals();
  }

  updateCartTotals() {
    let total = 0;
    document.querySelectorAll('.cart-item').forEach(row => {
      const price = this.parsePrice(row.querySelector('.item-price').textContent);
      const qty = Number(row.querySelector('.quantity-input').value) || 1;
      const subtotal = price * qty;
      row.querySelector('.item-subtotal').textContent = subtotal + ' ₸';
      total += subtotal;
    });

    document.querySelectorAll('.summary-value').forEach((el, i) => {
      if (i === 0 || i === 2) el.textContent = total + ' ₸';
    });
  }

  parsePrice(text) {
    return Number(String(text).replace(/[^\d]/g, '')) || 0;
  }

  updateCounters() {
    if (this.favoritesCounter) this.favoritesCounter.textContent = this.favoriteItems.size;
    if (this.cartCounter) this.cartCounter.textContent = this.cartItems.length;
  }

  syncFavoriteButtons() {
    document.querySelectorAll('.product-card').forEach(card => {
      const name = card.querySelector('h3')?.textContent?.trim();
      const btn = card.querySelector('.favorite-btn');
      if (name && btn && this.favoriteItems.has(name)) btn.classList.add('active');
    });
  }

  saveCart() { localStorage.setItem('furniro-cart', JSON.stringify(this.cartItems)); }
  loadCart() { return JSON.parse(localStorage.getItem('furniro-cart') || '[]'); }
  saveFavorites() { localStorage.setItem('furniro-favorites', JSON.stringify([...this.favoriteItems])); }
  loadFavorites() { return new Set(JSON.parse(localStorage.getItem('furniro-favorites') || '[]')); }

  showNotification(text, type='info') {
    const div = document.createElement('div');
    div.textContent = text;
    div.style.cssText = 'position:fixed;top:20px;right:20px;background:#333;color:#fff;padding:12px 18px;border-radius:8px;z-index:9999';
    document.body.appendChild(div);
    setTimeout(()=>div.remove(),2000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new ProductActions();
  app.renderCartPage();
});