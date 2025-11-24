// Cart state
let cartCount = 0;

// Product data for modal
const productDetails = {
    1: {
        name: 'Premium Headphones',
        price: 'Rp 1.299.000',
        originalPrice: 'Rp 1.799.000',
        rating: '★★★★★',
        ratingCount: '(128)',
        description: 'Headphone wireless premium dengan teknologi noise cancellation terbaru. Dilengkapi dengan driver audio berkualitas tinggi yang menghasilkan suara jernih dan bass yang dalam. Battery life hingga 30 jam dengan sekali charge.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        features: [
            'Active Noise Cancellation (ANC)',
            'Battery life 30 jam',
            'Bluetooth 5.0',
            'Fast charging 10 menit = 5 jam',
            'Comfortable ear cushions',
            'Foldable design dengan case'
        ]
    },
    2: {
        name: 'Smart Watch Pro',
        price: 'Rp 2.499.000',
        originalPrice: '',
        rating: '★★★★☆',
        ratingCount: '(89)',
        description: 'Jam tangan pintar dengan layar AMOLED yang tajam dan fitur kesehatan lengkap. Monitor detak jantung, oksigen darah, kualitas tidur, dan berbagai mode olahraga. Water resistant hingga 50 meter.',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        features: [
            'Layar AMOLED 1.4 inch',
            'Heart rate & SpO2 monitoring',
            'Sleep tracking',
            '100+ sports modes',
            'Water resistant 50M',
            'Battery 7 hari'
        ]
    },
    3: {
        name: 'Wireless Earbuds',
        price: 'Rp 899.000',
        originalPrice: 'Rp 1.299.000',
        rating: '★★★★★',
        ratingCount: '(256)',
        description: 'Earbuds wireless dengan kualitas audio premium dan desain ergonomis. Dilengkapi dengan charging case yang compact dan battery life hingga 24 jam total. Touch control untuk kemudahan penggunaan.',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
        features: [
            'True wireless stereo',
            'Touch control',
            'IPX5 water resistant',
            '24 jam battery dengan case',
            'Fast pairing',
            'Ergonomic fit'
        ]
    },
    4: {
        name: 'Smart Speaker',
        price: 'Rp 1.599.000',
        originalPrice: 'Rp 2.199.000',
        rating: '★★★★☆',
        ratingCount: '(174)',
        description: 'Speaker pintar dengan voice assistant terintegrasi dan kualitas audio 360 derajat. Kontrol smart home devices, streaming musik, dan banyak lagi hanya dengan suara Anda.',
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop',
        features: [
            'Voice assistant built-in',
            '360° audio premium',
            'Smart home control',
            'Multi-room audio',
            'Spotify & Apple Music',
            'WiFi & Bluetooth'
        ]
    },
    5: {
        name: 'Laptop Stand Pro',
        price: 'Rp 499.000',
        originalPrice: '',
        rating: '★★★★★',
        ratingCount: '(312)',
        description: 'Stand laptop aluminium dengan desain ergonomis yang dapat disesuaikan ketinggiannya. Meningkatkan postur tubuh dan ventilasi laptop. Portable dan kokoh untuk laptop hingga 17 inch.',
        image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop',
        features: [
            'Aluminium alloy premium',
            'Adjustable height & angle',
            'Mendukung laptop hingga 17"',
            'Anti-slip rubber pads',
            'Portable & foldable',
            'Ventilasi optimal'
        ]
    },
    6: {
        name: 'Mechanical Keyboard',
        price: 'Rp 1.899.000',
        originalPrice: 'Rp 2.499.000',
        rating: '★★★★★',
        ratingCount: '(445)',
        description: 'Keyboard mechanical dengan switch premium dan RGB lighting yang dapat dikustomisasi. Build quality terbaik dengan aluminum frame dan keycaps PBT. Hot-swappable untuk mengganti switch sesuai preferensi.',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
        features: [
            'Mechanical switches premium',
            'RGB per-key lighting',
            'Aluminum frame',
            'PBT keycaps',
            'Hot-swappable switches',
            'USB-C detachable cable'
        ]
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    animateOnScroll();
});

// Setup event listeners
function setupEventListeners() {
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });

    // View details buttons
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', handleViewDetails);
    });

    // Modal close
    const modalClose = document.getElementById('modalClose');
    const modal = document.getElementById('productModal');
    
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Modal add to cart
    const modalAddCart = document.getElementById('modalAddCart');
    modalAddCart.addEventListener('click', handleModalAddToCart);

    // Cart icon click
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.addEventListener('click', () => {
        showToast(`Anda memiliki ${cartCount} item di keranjang`);
    });
}

// Handle add to cart
function handleAddToCart(e) {
    const button = e.currentTarget;
    const productName = button.dataset.name;
    
    // Add animation to button
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);

    // Update cart count
    cartCount++;
    updateCartCount();

    // Show toast
    showToast(`${productName} ditambahkan ke keranjang!`);

    // Animate cart icon
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.animation = 'none';
    setTimeout(() => {
        cartIcon.style.animation = 'pulse 0.5s ease';
    }, 10);
}

// Handle view details
function handleViewDetails(e) {
    const button = e.currentTarget;
    const productId = button.dataset.id;
    const product = productDetails[productId];

    if (product) {
        openModal(product, productId);
    }
}

// Open modal
function openModal(product, productId) {
    const modal = document.getElementById('productModal');
    
    // Set modal content
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalRating').textContent = product.rating;
    document.getElementById('modalRatingCount').textContent = product.ratingCount;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = product.price;
    
    const originalPriceEl = document.getElementById('modalOriginalPrice');
    if (product.originalPrice) {
        originalPriceEl.textContent = product.originalPrice;
        originalPriceEl.style.display = 'inline';
    } else {
        originalPriceEl.style.display = 'none';
    }

    // Set features
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    // Set product ID to modal add cart button
    const modalAddCart = document.getElementById('modalAddCart');
    modalAddCart.dataset.id = productId;
    modalAddCart.dataset.name = product.name;

    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Handle modal add to cart
function handleModalAddToCart(e) {
    const button = e.currentTarget;
    const productName = button.dataset.name;

    // Update cart count
    cartCount++;
    updateCartCount();

    // Show toast
    showToast(`${productName} ditambahkan ke keranjang!`);

    // Close modal
    closeModal();

    // Animate cart icon
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.animation = 'none';
    setTimeout(() => {
        cartIcon.style.animation = 'pulse 0.5s ease';
    }, 10);
}

// Update cart count
function updateCartCount() {
    const cartCountEl = document.querySelector('.cart-count');
    cartCountEl.textContent = cartCount;
    
    // Animate count
    cartCountEl.style.animation = 'none';
    setTimeout(() => {
        cartCountEl.style.animation = 'pulse 0.5s ease';
    }, 10);
}

// Show toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Animate elements on scroll
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('productModal');
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// Smooth scroll behavior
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