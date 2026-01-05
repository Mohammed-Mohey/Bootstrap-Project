var cart = JSON.parse(localStorage.getItem('styleStoreCart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    
    if (document.getElementById('cart-items-container')) {
        renderCartPage();
    }
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image: btn.dataset.img
            };
            addToCart(product);
        });
    });
});

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartBadge();
    alert(`Product added to cart!`);
}

function saveCart() {
    localStorage.setItem('styleStoreCart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function renderCartPage() {
    var container = document.getElementById('cart-items-container');
    var subtotalEl = document.getElementById('cart-subtotal');
    var taxEl = document.getElementById('cart-tax');
    var totalEl = document.getElementById('cart-total');
    var countEl = document.getElementById('cart-count');
    
    if (!container) return;

    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="alert alert-info">Your cart is empty. <a href="index.html" class="alert-link">Start Shopping</a></div>';
        if(subtotalEl) subtotalEl.textContent = '$0.00';
        if(taxEl) taxEl.textContent = '$0.00';
        if(totalEl) totalEl.textContent = '$0.00';
        if(countEl) countEl.textContent = '(0 items)';
        return;
    }

    var subtotal = 0;

    cart.forEach(item => {
        var itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        var cartItem = document.createElement('div');
        cartItem.className = 'card border-0 shadow-sm mb-3';
        cartItem.innerHTML = `
            <div class="card-body p-4">
                <div class="row align-items-center">
                    <div class="col-md-6 d-flex align-items-center gap-3">
                        <div class="bg-light rounded-3 p-2 d-flex align-items-center justify-content-center" style="width: 80px; height: 80px;">
                            <img src="${item.image}" alt="${item.name}" class="img-fluid" style="max-height: 100%;">
                        </div>
                        <div>
                            <h5 class="fw-bold fs-6 mb-1">${item.name}</h5>
                            <a href="#" class="text-danger small text-decoration-none" onclick="removeFromCart('${item.id}')"><i class="fa-regular fa-trash-can me-1"></i> Remove</a>
                        </div>
                    </div>
                    <div class="col-md-3 my-3 my-md-0 d-flex justify-content-center">
                        <div class="input-group input-group-sm" style="width: 100px;">
                            <button class="btn btn-outline-secondary border-0" type="button" onclick="updateQuantity('${item.id}', -1)"> - </button>
                            <input type="text" class="form-control text-center border-0 fw-bold" value="${item.quantity}" readonly>
                            <button class="btn btn-outline-secondary border-0" type="button" onclick="updateQuantity('${item.id}', 1)"> + </button>
                        </div>
                    </div>
                    <div class="col-md-3 text-end">
                        <span class="fw-bold fs-5">$${itemTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(cartItem);
    });

    var tax = subtotal * 0.08;
    var shipping = subtotal > 50 ? 0 : 15;
    var total = subtotal + tax + shipping;

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    if (countEl) countEl.textContent = `(${cart.reduce((s, i) => s + i.quantity, 0)} items)`;
    
}

function updateQuantity(id, change) {
    var item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }
    saveCart();
    updateCartBadge();
    renderCartPage();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartBadge();
    renderCartPage();
}
