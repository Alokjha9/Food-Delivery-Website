// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    displayMenu();
    setupEventListeners();
    setupContactForm();
});

// Display menu items
function displayMenu(items = null) {
    const menuGrid = document.getElementById('menuGrid');
    const itemsToShow = items || getMenuData();
    
    menuGrid.innerHTML = itemsToShow.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-item-footer">
                    <span class="price">₹${item.price}</span>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
                <small style="color: #999; font-size: 0.9rem;">From ${item.restaurant}</small>
            </div>
        </div>
    `).join('');
}

// Filter menu by category
function filterByCategory(category) {
    const items = getMenuByCategory(category);
    displayMenu(items);
    
    // Update active category
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    event.target.closest('.category-card').classList.add('active');
}

// Filter menu by search
function filterMenu() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query === '') {
        displayMenu();
    } else {
        const filteredItems = searchMenuItems(query);
        displayMenu(filteredItems);
    }
}

// Scroll to menu section
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({
        behavior: 'smooth'
    });
}

// Checkout functionality
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', true);
        return;
    }
    
    const checkoutModal = document.getElementById('checkoutModal');
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    // Populate checkout items
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${(item.price * item.quantity)}</span>
        </div>
    `).join('');
    
    checkoutTotal.textContent = calculateCartTotal();
    
    checkoutModal.classList.add('active');
}

// Close checkout modal
function closeCheckout() {
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.remove('active');
}

// Handle checkout form submission
function setupEventListeners() {
    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(checkoutForm);
        const customerName = document.getElementById('customerName').value;
        const customerPhone = document.getElementById('customerPhone').value;
        const customerAddress = document.getElementById('customerAddress').value;
        const paymentMethod = document.getElementById('paymentMethod').value;
        
        if (!customerName || !customerPhone || !customerAddress || !paymentMethod) {
            showNotification('Please fill in all required fields', true);
            return;
        }
        
        // Simulate order processing
        processOrder({
            customer: {
                name: customerName,
                phone: customerPhone,
                address: customerAddress
            },
            paymentMethod: paymentMethod,
            items: cart,
            total: calculateCartTotal()
        });
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            closeCheckout();
            closeSuccess();
        }
    });
    
    // Handle escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCheckout();
            closeSuccess();
            if (document.getElementById('cartSidebar').classList.contains('active')) {
                toggleCart();
            }
        }
    });
}

// Process order
function processOrder(orderData) {
    // Show loading state
    const submitBtn = document.querySelector('.place-order-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        const orderId = generateOrderId();
        
        // Store order in localStorage (simulate database)
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push({
            id: orderId,
            ...orderData,
            timestamp: new Date().toISOString(),
            status: 'confirmed'
        });
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        updateCartCount();
        
        // Close checkout modal
        closeCheckout();
        
        // Show success modal
        showOrderSuccess(orderId);
        
        // Reset form
        document.getElementById('checkoutForm').reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Close cart sidebar
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        
    }, 2000);
}

// Generate random order ID
function generateOrderId() {
    return 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Show order success modal
function showOrderSuccess(orderId) {
    const successModal = document.getElementById('successModal');
    const orderIdSpan = document.getElementById('orderId');
    
    orderIdSpan.textContent = orderId;
    successModal.classList.add('active');
}

// Close success modal
function closeSuccess() {
    const successModal = document.getElementById('successModal');
    successModal.classList.remove('active');
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Add loading animation to images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu items for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(item);
        });
    }, 100);
});

// Contact form functionality
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value
        };
        
        // Validate required fields
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showNotification('Please fill in all required fields', true);
            return;
        }
        
        // Show loading state
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate sending message
        setTimeout(() => {
            // Store message in localStorage (simulate database)
            const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            messages.push({
                id: 'MSG' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                ...formData,
                timestamp: new Date().toISOString(),
                status: 'received'
            });
            localStorage.setItem('contactMessages', JSON.stringify(messages));
            
            // Reset form
            contactForm.reset();
            
            // Show success message
            showNotification('Thank you! Your message has been sent successfully. We will get back to you soon.');
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
        }, 2000);
    });
}