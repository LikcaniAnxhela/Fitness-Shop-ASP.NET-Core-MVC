// ===================== SIDEBAR =====================
function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function toggleShopDropdown() {
    const submenu = document.getElementById('shopSubmenu');
    const arrow = document.getElementById('shopArrow');
    submenu.classList.toggle('open');
    arrow.classList.toggle('open');
}

// ===================== CART =====================
let cart = JSON.parse(localStorage.getItem('aurafit_cart') || '[]');

function saveCart() {
    localStorage.setItem('aurafit_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    const badges = document.querySelectorAll('#cartBadge, #cartBadgeTop');
    badges.forEach(b => { if (b) b.textContent = total; });
}

function addToCart(id, name, price, category, emoji) {
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name, price, category, emoji, qty: 1 });
    }
    saveCart();
    showToast(`${name} added to cart!`);
}

function buyNow(id, name, price, category, emoji) {
    addToCart(id, name, price, category, emoji);
    window.location.href = '/Shop/Cart';
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(id); return; }
    saveCart();
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartContainer');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <span>🛍️</span>
                <h2>Your cart is empty</h2>
                <p>Explore our collection and add some items.</p>
                <br>
                <a href="/Shop/Supplements" class="btn-primary">Start Shopping</a>
            </div>`;
        return;
    }

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal > 80 ? 0 : 7.99;
    const total = subtotal + shipping;

    container.innerHTML = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                ${cart.map(item => `
                    <tr>
                        <td>
                            <div style="display:flex;align-items:center;gap:0.75rem">
                                <span style="font-size:2rem">${item.emoji}</span>
                                <div>
                                    <div class="cart-item-name">${item.name}</div>
                                    <div class="cart-item-category">${item.category}</div>
                                </div>
                            </div>
                        </td>
                        <td>€${item.price.toFixed(2)}</td>
                        <td>
                            <div class="qty-control">
                                <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
                                <span class="qty-display">${item.qty}</span>
                                <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
                            </div>
                        </td>
                        <td>€${(item.price * item.qty).toFixed(2)}</td>
                        <td>
                            <button class="remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>

        <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row"><span>Subtotal</span><span>€${subtotal.toFixed(2)}</span></div>
            <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : '€' + shipping.toFixed(2)}</span></div>
            ${shipping > 0 ? `<div style="font-size:0.78rem;color:var(--mocha);margin-bottom:0.5rem">Free shipping on orders over €80</div>` : ''}
            <div class="summary-row total"><span>Total</span><span>€${total.toFixed(2)}</span></div>
            <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
        </div>`;
}

function checkout() {
    if (cart.length === 0) return;
    showToast('Checkout coming soon! Thank you for shopping with AuraFit 💛');
    setTimeout(() => {
        cart = [];
        saveCart();
        renderCart();
    }, 2000);
}

// ===================== TOAST =====================
function showToast(msg) {
    let toast = document.getElementById('auraToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'auraToast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderCart();

    // Keyboard close
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeSidebar();
    });

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-up').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
});
