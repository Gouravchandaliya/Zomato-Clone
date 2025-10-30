document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.querySelector('.hero input');

    // Animate input field on focus
    searchInput.addEventListener('focus', function () {
        searchInput.style.width = '380px';
        searchInput.style.transition = 'width 0.4s ease';
    });

    // Return to normal size when not in focus
    searchInput.addEventListener('blur', function () {
        searchInput.style.width = '320px';
    });

    // Add smooth fade-in for features
    const features = document.querySelectorAll('.feature');
    features.forEach((feature, index) => {
        feature.style.opacity = 0;
        feature.style.transform = 'translateY(30px)';
        setTimeout(() => {
            feature.style.transition = "all 0.6s ease";
            feature.style.opacity = 1;
            feature.style.transform = 'translateY(0)';
        }, 400 * index);
    });

    // Modal elements
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const cartModal = document.getElementById('cart-modal');
    const paymentModal = document.getElementById('payment-modal');

    // Buttons and links
    const loginLink = document.getElementById('login-link');
    const signupLink = document.getElementById('signup-link');
    const cartLink = document.getElementById('cart-link');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Close buttons
    const closeButtons = document.querySelectorAll('.close');

    // Forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const paymentForm = document.getElementById('payment-form');

    // Cart elements
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const paymentSuccess = document.getElementById('payment-success');

    // Cart data
    let cart = JSON.parse(localStorage.getItem('zomato-cart')) || [];

    // Modal functions
    function openModal(modal) {
        modal.style.display = 'block';
    }

    function closeModal(modal) {
        modal.style.display = 'none';
    }

    // Event listeners for modal opens
    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(loginModal);
    });

    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(signupModal);
    });

    cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        updateCartDisplay();
        openModal(cartModal);
    });

    checkoutBtn.addEventListener('click', () => {
        closeModal(cartModal);
        openModal(paymentModal);
    });

    // Event listeners for modal closes
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(loginModal);
            closeModal(signupModal);
            closeModal(cartModal);
            closeModal(paymentModal);
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === signupModal) closeModal(signupModal);
        if (e.target === cartModal) closeModal(cartModal);
        if (e.target === paymentModal) closeModal(paymentModal);
    });

    // Form validations
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        if (!email || !password) {
            alert('Please fill in all fields.');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            alert('Please enter a valid email.');
            return;
        }

        alert('Login successful!');
        closeModal(loginModal);
        loginForm.reset();
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        if (!email || !password || !confirmPassword) {
            alert('Please fill in all fields.');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            alert('Please enter a valid email.');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        alert('Signup successful!');
        closeModal(signupModal);
        signupForm.reset();
    });

    // Cart functions
    function addToCart(name, price) {
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price: parseFloat(price), quantity: 1 });
        }
        saveCart();
        updateCartCount();
    }

    function removeFromCart(name) {
        cart = cart.filter(item => item.name !== name);
        saveCart();
        updateCartDisplay();
        updateCartCount();
    }

    function updateCartDisplay() {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <span>${item.name} (x${item.quantity}) - $${itemTotal.toFixed(2)}</span>
                <button onclick="removeFromCart('${item.name}')">Remove</button>
            `;
            cartItems.appendChild(itemDiv);
        });
        cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    }

    function updateCartCount() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = count;
    }

    function saveCart() {
        localStorage.setItem('zomato-cart', JSON.stringify(cart));
    }

    // Make removeFromCart global for onclick
    window.removeFromCart = removeFromCart;

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            addToCart(name, price);
            alert(`${name} added to cart!`);
        });
    });

    // Payment form
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cardNumber = paymentForm.querySelector('input[placeholder="Card Number"]').value;
        const expiry = paymentForm.querySelector('input[placeholder="Expiry Date (MM/YY)"]').value;
        const cvv = paymentForm.querySelector('input[placeholder="CVV"]').value;

        if (!cardNumber || !expiry || !cvv) {
            alert('Please fill in all payment details.');
            return;
        }

        // Simulate payment success
        paymentForm.style.display = 'none';
        paymentSuccess.style.display = 'block';
        setTimeout(() => {
            closeModal(paymentModal);
            cart = [];
            saveCart();
            updateCartCount();
            paymentForm.style.display = 'block';
            paymentSuccess.style.display = 'none';
            paymentForm.reset();
        }, 2000);
    });

    // Scroll-triggered animations for restaurants
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    });

    document.querySelectorAll('.restaurant').forEach(restaurant => {
        observer.observe(restaurant);
    });

    // Initialize cart count
    updateCartCount();
});
