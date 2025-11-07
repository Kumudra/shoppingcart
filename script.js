let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price: parseFloat(price), quantity: 1 });
    }
    saveCart();
    updateCart();
}

// Remove item from cart
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCart();
}

// Update item quantity
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            saveCart();
            updateCart();
        }
    }
}

// Checkout function
function checkout() {
    const cartContent = document.getElementById('cart-content');
    const cartItems = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');
    const cartTotal = document.getElementById('cart-total');

    // Clear cart items and add receipt content
    cartItems.innerHTML = '';

    // Add receipt title
    const receiptTitle = document.createElement('div');
    receiptTitle.className = 'receipt';
    receiptTitle.innerHTML = '<h4>Receipt</h4>';
    cartItems.appendChild(receiptTitle);

    // Add receipt items
    const receiptItemsDiv = document.createElement('div');
    receiptItemsDiv.id = 'receipt-items';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'receipt-item';
        itemDiv.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        receiptItemsDiv.appendChild(itemDiv);
    });
    cartItems.appendChild(receiptItemsDiv);

    // Add receipt image
    const imgDiv = document.createElement('div');
    imgDiv.innerHTML = `<img src="oc-receipt.png" alt="Decoration" style="width: 200px; height: auto; display: block; margin: 10px auto; opacity: 0.7;">`;
    cartItems.appendChild(imgDiv);

    // Change checkout button to back to cart
    checkoutBtn.textContent = 'Back to Cart';
    checkoutBtn.onclick = backToCart;
}

// Back to cart function
function backToCart() {
    const checkoutBtn = document.getElementById('checkout-btn');

    // Change back to cart button to checkout
    checkoutBtn.textContent = 'Checkout';
    checkoutBtn.onclick = checkout;

    // Reload the cart
    updateCart();
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.querySelector('.cart-count');

    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h5 style="text-align: center; opacity: 0.7;">empty...</h5>
                <img src="oc-empty.png" alt="Decoration" style="width: 180px; height: auto; display: block; margin: 10px auto; opacity: 0.7;">
            </div>
        `;
        cartTotal.textContent = '0.00';
        cartCount.textContent = '0';
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span class="cart-item-name">${item.name}</span>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
            </div>
            <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            <button class="remove-btn" onclick="removeFromCart('${item.name}')">&times;</button>
        `;
        cartItems.appendChild(itemDiv);
    });

    // Add additional decoration image when cart has items
    const imgDiv = document.createElement('div');
    imgDiv.className = 'cart-decoration';
    imgDiv.innerHTML = `<img src="oc-shopping.png" alt="Decoration" style="width: 150px; height: auto; display: block; margin: 10px auto; opacity: 0.7;">`;
    cartItems.appendChild(imgDiv);

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
}

// Event listeners for add to cart buttons
document.addEventListener('DOMContentLoaded', function() {
    updateCart(); // Load cart on page load
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            addToCart(name, price);
        });
    });

    // Set onclick for checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.onclick = checkout;
    }
});