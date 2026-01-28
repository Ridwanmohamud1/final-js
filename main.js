// Farmers' Market Web Application - Main JavaScript File

// ========== APPLICATION STATE ==========
let state = {
    stalls: [
        {
            id: 1,
            name: "Organic Veggies Co.",
            seller: "Tom Farmer",
            category: "vegetables",
            revenue: 1250.75,
            products: [
                { id: 101, name: "Organic Tomatoes", price: 3.50, category: "vegetables", quantity: 50, description: "Fresh organic tomatoes", sold: 15 },
                { id: 102, name: "Bell Peppers", price: 2.75, category: "vegetables", quantity: 30, description: "Mixed color bell peppers", sold: 8 },
                { id: 103, name: "Carrots", price: 1.80, category: "vegetables", quantity: 40, description: "Fresh organic carrots", sold: 12 }
            ]
        },
        {
            id: 2,
            name: "Fresh Fruits Garden",
            seller: "Sarah Orchard",
            category: "fruits",
            revenue: 980.50,
            products: [
                { id: 201, name: "Apples", price: 2.50, category: "fruits", quantity: 60, description: "Crisp red apples", sold: 20 },
                { id: 202, name: "Strawberries", price: 4.25, category: "fruits", quantity: 25, description: "Fresh sweet strawberries", sold: 10 }
            ]
        },
        {
            id: 3,
            name: "Dairy Delight",
            seller: "Mike Milkman",
            category: "dairy",
            revenue: 750.25,
            products: [
                { id: 301, name: "Organic Milk", price: 3.00, category: "dairy", quantity: 40, description: "Fresh organic milk", sold: 18 },
                { id: 302, name: "Cheese", price: 5.50, category: "dairy", quantity: 20, description: "Aged cheddar cheese", sold: 7 }
            ]
        },
        {
            id: 4,
            name: "Bakery Corner",
            seller: "Anna Baker",
            category: "bakery",
            revenue: 620.80,
            products: [
                { id: 401, name: "Sourdough Bread", price: 4.50, category: "bakery", quantity: 35, description: "Artisan sourdough", sold: 12 },
                { id: 402, name: "Croissants", price: 2.75, category: "bakery", quantity: 50, description: "Buttery croissants", sold: 15 }
            ]
        }
    ],
    cart: [],
    salesHistory: [
        { id: 1001, product: "Organic Tomatoes", stall: "Organic Veggies Co.", quantity: 2, amount: 7.00, time: "2023-10-15 09:30" },
        { id: 1002, product: "Apples", stall: "Fresh Fruits Garden", quantity: 3, amount: 7.50, time: "2023-10-15 10:15" },
        { id: 1003, product: "Organic Milk", stall: "Dairy Delight", quantity: 1, amount: 3.00, time: "2023-10-15 11:45" },
        { id: 1004, product: "Sourdough Bread", stall: "Bakery Corner", quantity: 1, amount: 4.50, time: "2023-10-14 14:20" },
        { id: 1005, product: "Bell Peppers", stall: "Organic Veggies Co.", quantity: 2, amount: 5.50, time: "2023-10-14 16:10" }
    ],
    nextStallId: 5,
    nextProductId: 500,
    nextSaleId: 1006,
    nextOrderId: 2
};

// ========== DOM ELEMENTS ==========
const elements = {
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    cartCount: document.getElementById('cart-count'),
    themeToggle: document.getElementById('theme-toggle'),
    
    // Pages
    pages: document.querySelectorAll('.page'),
    
    // Home page
    featuredProductsContainer: document.getElementById('featured-products-container'),
    startSellingBtn: document.getElementById('start-selling-btn'),
    
    // Marketplace page
    searchInput: document.getElementById('search-input'),
    categoryFilter: document.getElementById('category-filter'),
    stallFilter: document.getElementById('stall-filter'),
    stallsContainer: document.getElementById('stalls-container'),
    productsContainer: document.getElementById('products-container'),
    
    // Cart page
    cartItemsContainer: document.getElementById('cart-items-container'),
    emptyCartMessage: document.getElementById('empty-cart-message'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartTotal: document.getElementById('cart-total'),
    checkoutBtn: document.getElementById('checkout-btn'),
    
    // Analytics page
    totalItemsSold: document.getElementById('total-items-sold'),
    totalRevenue: document.getElementById('total-revenue'),
    activeStalls: document.getElementById('active-stalls'),
    avgOrderValue: document.getElementById('avg-order-value'),
    salesTableBody: document.getElementById('sales-table-body'),
    topProductsChart: document.getElementById('top-products-chart'),
    revenueChart: document.getElementById('revenue-chart'),
    
    // Modals
    createStallBtn: document.getElementById('create-stall-btn'),
    stallModal: document.getElementById('stall-modal'),
    productModal: document.getElementById('product-modal'),
    checkoutModal: document.getElementById('checkout-modal'),
    modalCloses: document.querySelectorAll('.modal-close'),
    
    // Forms
    stallForm: document.getElementById('stall-form'),
    productForm: document.getElementById('product-form'),
    productModalTitle: document.getElementById('product-modal-title'),
    productSubmitBtn: document.getElementById('product-submit-btn'),
    
    // Checkout
    orderId: document.getElementById('order-id'),
    orderTotal: document.getElementById('order-total'),
    
    // Toast
    toast: document.getElementById('toast')
};

// ========== UTILITY FUNCTIONS ==========
function loadFromLocalStorage() {
    const savedState = localStorage.getItem('farmersMarketState');
    if (savedState) {
        const parsed = JSON.parse(savedState);
        state.stalls = parsed.stalls || state.stalls;
        state.cart = parsed.cart || state.cart;
        state.salesHistory = parsed.salesHistory || state.salesHistory;
        state.nextStallId = parsed.nextStallId || state.nextStallId;
        state.nextProductId = parsed.nextProductId || state.nextProductId;
        state.nextSaleId = parsed.nextSaleId || state.nextSaleId;
        state.nextOrderId = parsed.nextOrderId || state.nextOrderId;
    }
}

function saveToLocalStorage() {
    localStorage.setItem('farmersMarketState', JSON.stringify(state));
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearAllProductErrors() {
    clearError('product-name-error');
    clearError('product-price-error');
    clearError('product-category-error');
    clearError('product-quantity-error');
}

function openModal(modal) {
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function showToast(message, type = 'success') {
    const toast = elements.toast;
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    if (type === 'warning') {
        toast.style.backgroundColor = 'var(--warning-color)';
    } else {
        toast.style.backgroundColor = 'var(--accent-color)';
    }
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function updateUI() {
    updateCartCount();
    
    // Update cart if cart page is active
    if (window.location.hash === '#cart') {
        renderCart();
    }
    
    // Save to localStorage
    saveToLocalStorage();
}

// ========== INITIALIZATION ==========
function init() {
    console.log("Farmers' Market App Initializing...");
    
    // Load from localStorage if available
    loadFromLocalStorage();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize the UI
    updateUI();
    
    // Show home page by default
    showPage('home');
    
    console.log("App initialized successfully!");
}

// ========== EVENT LISTENERS SETUP ==========
function setupEventListeners() {
    // Navigation
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('href').substring(1);
            showPage(pageId);
            
            // Update active nav link
            elements.navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Start selling button
    if (elements.startSellingBtn) {
        elements.startSellingBtn.addEventListener('click', () => {
            openModal(elements.stallModal);
        });
    }
    
    // Create stall button
    if (elements.createStallBtn) {
        elements.createStallBtn.addEventListener('click', () => {
            openModal(elements.stallModal);
        });
    }
    
    // Search input
    if (elements.searchInput) {
        elements.searchInput.addEventListener('keyup', () => {
            filterProducts();
        });
    }
    
    // Category filter
    if (elements.categoryFilter) {
        elements.categoryFilter.addEventListener('change', () => {
            filterProducts();
        });
    }
    
    // Stall filter
    if (elements.stallFilter) {
        elements.stallFilter.addEventListener('change', () => {
            filterProducts();
        });
    }
    
    // Checkout button
    if (elements.checkoutBtn) {
        elements.checkoutBtn.addEventListener('click', () => {
            if (state.cart.length > 0) {
                processCheckout();
            }
        });
    }
    
    // Modal close buttons
    elements.modalCloses.forEach(btn => {
        btn.addEventListener('click', () => {
            closeAllModals();
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
    
    // Stall form submission
    if (elements.stallForm) {
        elements.stallForm.addEventListener('submit', handleStallSubmit);
    }
    
    // Product form submission
    if (elements.productForm) {
        elements.productForm.addEventListener('submit', handleProductSubmit);
    }
    
    // Window hash change (for navigation)
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.substring(1);
        if (hash && ['home', 'marketplace', 'cart', 'analytics', 'about'].includes(hash)) {
            showPage(hash);
            
            // Update active nav link
            elements.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${hash}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // Responsive hamburger menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.toggle('show');
        });
    }
}

// ========== PAGE MANAGEMENT ==========
function showPage(pageId) {
    // Hide all pages
    elements.pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update URL hash
        window.location.hash = pageId;
        
        // Load page-specific content
        switch(pageId) {
            case 'home':
                renderFeaturedProducts();
                break;
            case 'marketplace':
                renderStalls();
                renderProducts();
                populateStallFilter();
                break;
            case 'cart':
                renderCart();
                break;
            case 'analytics':
                updateAnalytics();
                renderSalesTable();
                renderCharts();
                break;
        }
    }
}

// ========== STALL MANAGEMENT ==========
function handleStallSubmit(e) {
    e.preventDefault();
    
    const stallName = document.getElementById('stall-name').value.trim();
    const sellerName = document.getElementById('seller-name').value.trim();
    const stallCategory = document.getElementById('stall-category').value;
    
    // Validation
    let isValid = true;
    
    if (!stallName) {
        showError('stall-name-error', 'Stall name is required');
        isValid = false;
    } else {
        clearError('stall-name-error');
    }
    
    if (!sellerName) {
        showError('seller-name-error', 'Seller name is required');
        isValid = false;
    } else {
        clearError('seller-name-error');
    }
    
    if (!isValid) return;
    
    // Create new stall
    const newStall = {
        id: state.nextStallId++,
        name: stallName,
        seller: sellerName,
        category: stallCategory,
        revenue: 0,
        products: []
    };
    
    state.stalls.push(newStall);
    
    // Reset form
    elements.stallForm.reset();
    
    // Close modal
    closeAllModals();
    
    // Update UI
    updateUI();
    
    // Show success message
    showToast('Stall created successfully!');
    
    // If on marketplace page, refresh
    if (window.location.hash === '#marketplace') {
        renderStalls();
        populateStallFilter();
    }
}

function renderStalls() {
    if (!elements.stallsContainer) return;
    
    elements.stallsContainer.innerHTML = '';
    
    state.stalls.forEach(stall => {
        const stallCard = document.createElement('div');
        stallCard.className = 'stall-card';
        
        stallCard.innerHTML = `
            <div class="stall-header">
                <div class="stall-name">${stall.name}</div>
                <div class="stall-seller">by ${stall.seller}</div>
            </div>
            <div class="stall-body">
                <div class="stall-category">${stall.category}</div>
                <p>${stall.products.length} products available</p>
                <p>Revenue: £${stall.revenue.toFixed(2)}</p>
                <div class="stall-actions">
                    <button class="btn-small btn-add-to-cart" onclick="addProductToStall(${stall.id})">
                        <i class="fas fa-plus"></i> Add Product
                    </button>
                </div>
            </div>
        `;
        
        elements.stallsContainer.appendChild(stallCard);
    });
}

function populateStallFilter() {
    if (!elements.stallFilter) return;
    
    // Keep the "All Stalls" option
    elements.stallFilter.innerHTML = '<option value="all">All Stalls</option>';
    
    // Add each stall as an option
    state.stalls.forEach(stall => {
        const option = document.createElement('option');
        option.value = stall.id;
        option.textContent = stall.name;
        elements.stallFilter.appendChild(option);
    });
}

function addProductToStall(stallId) {
    // Find the stall
    const stall = state.stalls.find(s => s.id === stallId);
    if (!stall) return;
    
    // Set up product form for this stall
    document.getElementById('product-form').dataset.stallId = stallId;
    elements.productModalTitle.textContent = `Add Product to ${stall.name}`;
    elements.productSubmitBtn.textContent = 'Add Product';
    
    // Reset form
    elements.productForm.reset();
    document.getElementById('product-id').value = '';
    
    // Clear any errors
    clearAllProductErrors();
    
    // Open modal
    openModal(elements.productModal);
}

// ========== PRODUCT MANAGEMENT ==========
function handleProductSubmit(e) {
    e.preventDefault();
    
    const productId = document.getElementById('product-id').value;
    const productName = document.getElementById('product-name').value.trim();
    const productPrice = parseFloat(document.getElementById('product-price').value);
    const productCategory = document.getElementById('product-category').value;
    const productQuantity = parseInt(document.getElementById('product-quantity').value);
    const productDescription = document.getElementById('product-description').value.trim();
    const stallId = parseInt(elements.productForm.dataset.stallId);
    
    // Validation
    let isValid = true;
    
    if (!productName) {
        showError('product-name-error', 'Product name is required');
        isValid = false;
    } else {
        clearError('product-name-error');
    }
    
    if (!productPrice || productPrice <= 0) {
        showError('product-price-error', 'Price must be greater than 0');
        isValid = false;
    } else {
        clearError('product-price-error');
    }
    
    if (!productCategory) {
        showError('product-category-error', 'Category is required');
        isValid = false;
    } else {
        clearError('product-category-error');
    }
    
    if (!productQuantity || productQuantity <= 0) {
        showError('product-quantity-error', 'Quantity must be greater than 0');
        isValid = false;
    } else {
        clearError('product-quantity-error');
    }
    
    if (!isValid) return;
    
    // Find the stall
    const stall = state.stalls.find(s => s.id === stallId);
    if (!stall) return;
    
    if (productId) {
        // Editing existing product
        const productIndex = stall.products.findIndex(p => p.id == productId);
        if (productIndex !== -1) {
            stall.products[productIndex] = {
                ...stall.products[productIndex],
                name: productName,
                price: productPrice,
                category: productCategory,
                quantity: productQuantity,
                description: productDescription || stall.products[productIndex].description
            };
        }
    } else {
        // Adding new product
        const newProduct = {
            id: state.nextProductId++,
            name: productName,
            price: productPrice,
            category: productCategory,
            quantity: productQuantity,
            description: productDescription,
            sold: 0
        };
        
        stall.products.push(newProduct);
    }
    
    // Reset form
    elements.productForm.reset();
    document.getElementById('product-id').value = '';
    
    // Close modal
    closeAllModals();
    
    // Update UI
    updateUI();
    
    // Show success message
    showToast(productId ? 'Product updated successfully!' : 'Product added successfully!');
    
    // Refresh marketplace if open
    if (window.location.hash === '#marketplace') {
        renderProducts();
    }
}

function renderProducts() {
    if (!elements.productsContainer) return;
    
    // Get filter values
    const searchTerm = elements.searchInput ? elements.searchInput.value.toLowerCase() : '';
    const categoryFilter = elements.categoryFilter ? elements.categoryFilter.value : 'all';
    const stallFilter = elements.stallFilter ? elements.stallFilter.value : 'all';
    
    // Clear container
    elements.productsContainer.innerHTML = '';
    
    // Collect all products from all stalls
    let allProducts = [];
    state.stalls.forEach(stall => {
        stall.products.forEach(product => {
            allProducts.push({
                ...product,
                stallId: stall.id,
                stallName: stall.name,
                sellerName: stall.seller
            });
        });
    });
    
    // Apply filters
    let filteredProducts = allProducts.filter(product => {
        // Search filter
        if (searchTerm && !product.name.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        // Category filter
        if (categoryFilter !== 'all' && product.category !== categoryFilter) {
            return false;
        }
        
        // Stall filter
        if (stallFilter !== 'all' && product.stallId != stallFilter) {
            return false;
        }
        
        return true;
    });
    
    // Display products
    if (filteredProducts.length === 0) {
        elements.productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <p>No products found matching your criteria</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-header">
                <div class="product-name">${product.name}</div>
                <div class="product-price">£${product.price.toFixed(2)}</div>
            </div>
            <div class="product-body">
                <div class="product-category">${product.category}</div>
                <div class="product-quantity">Available: ${product.quantity} units</div>
                ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
                <p class="product-stall">Sold by: ${product.stallName}</p>
                <div class="product-actions">
                    <button class="btn-small btn-add-to-cart" onclick="addToCart(${product.stallId}, ${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn-small btn-edit" onclick="editProduct(${product.stallId}, ${product.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-small btn-delete" onclick="deleteProduct(${product.stallId}, ${product.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        
        elements.productsContainer.appendChild(productCard);
    });
}

function filterProducts() {
    renderProducts();
}

function editProduct(stallId, productId) {
    // Find the stall and product
    const stall = state.stalls.find(s => s.id === stallId);
    if (!stall) return;
    
    const product = stall.products.find(p => p.id === productId);
    if (!product) return;
    
    // Set up product form for editing
    document.getElementById('product-form').dataset.stallId = stallId;
    elements.productModalTitle.textContent = `Edit ${product.name}`;
    elements.productSubmitBtn.textContent = 'Update Product';
    
    // Fill form with product data
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-quantity').value = product.quantity;
    document.getElementById('product-description').value = product.description || '';
    
    // Clear any errors
    clearAllProductErrors();
    
    // Open modal
    openModal(elements.productModal);
}

function deleteProduct(stallId, productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    // Find the stall
    const stall = state.stalls.find(s => s.id === stallId);
    if (!stall) return;
    
    // Remove the product
    const productIndex = stall.products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        stall.products.splice(productIndex, 1);
    }
    
    // Update UI
    updateUI();
    
    // Show success message
    showToast('Product deleted successfully!');
    
    // Refresh marketplace if open
    if (window.location.hash === '#marketplace') {
        renderProducts();
    }
}

function renderFeaturedProducts() {
    if (!elements.featuredProductsContainer) return;
    
    elements.featuredProductsContainer.innerHTML = '';
    
    // Get 4 random products as featured
    let allProducts = [];
    state.stalls.forEach(stall => {
        stall.products.forEach(product => {
            allProducts.push({
                ...product,
                stallName: stall.name
            });
        });
    });
    
    // Shuffle and take first 4
    const shuffled = allProducts.sort(() => 0.5 - Math.random());
    const featured = shuffled.slice(0, 4);
    
    if (featured.length === 0) {
        elements.featuredProductsContainer.innerHTML = '<p>No products available yet.</p>';
        return;
    }
    
    featured.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-header">
                <div class="product-name">${product.name}</div>
                <div class="product-price">£${product.price.toFixed(2)}</div>
            </div>
            <div class="product-body">
                <div class="product-category">${product.category}</div>
                <p>From ${product.stallName}</p>
                <button class="btn-small btn-add-to-cart" onclick="addToCartFromFeatured(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        
        elements.featuredProductsContainer.appendChild(productCard);
    });
}

function addToCartFromFeatured(productId) {
    // Find the product in any stall
    for (const stall of state.stalls) {
        const product = stall.products.find(p => p.id === productId);
        if (product) {
            addToCart(stall.id, productId);
            break;
        }
    }
}

// ========== SHOPPING CART ==========
function addToCart(stallId, productId) {
    // Find the stall and product
    const stall = state.stalls.find(s => s.id === stallId);
    if (!stall) return;
    
    const product = stall.products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if product is already in cart
    const existingItem = state.cart.find(item => 
        item.stallId === stallId && item.productId === productId
    );
    
    if (existingItem) {
        // Increase quantity if available
        if (existingItem.quantity < product.quantity) {
            existingItem.quantity++;
        } else {
            showToast(`Only ${product.quantity} units available!`, 'warning');
            return;
        }
    } else {
        // Add new item to cart
        if (product.quantity > 0) {
            state.cart.push({
                id: Date.now(), // Simple unique ID
                stallId,
                productId,
                name: product.name,
                price: product.price,
                stallName: stall.name,
                quantity: 1,
                maxQuantity: product.quantity
            });
        } else {
            showToast('Product is out of stock!', 'warning');
            return;
        }
    }
    
    // Update UI
    updateCartCount();
    
    // Show success message
    showToast(`${product.name} added to cart!`);
    
    // If on cart page, refresh it
    if (window.location.hash === '#cart') {
        renderCart();
    }
    
    // Save to localStorage
    saveToLocalStorage();
}

function renderCart() {
    if (!elements.cartItemsContainer || !elements.emptyCartMessage) return;
    
    if (state.cart.length === 0) {
        elements.emptyCartMessage.style.display = 'block';
        elements.cartItemsContainer.innerHTML = '';
        updateCartSummary(0);
        return;
    }
    
    elements.emptyCartMessage.style.display = 'none';
    
    // Clear container
    elements.cartItemsContainer.innerHTML = '';
    
    let subtotal = 0;
    
    state.cart.forEach((item, index) => {
        // Calculate item total
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <i class="fas fa-carrot"></i>
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>From: ${item.stallName}</p>
                <div class="cart-item-price">£${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateCartQuantity(${index}, ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${index}, ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="cart-item-total">£${itemTotal.toFixed(2)}</div>
                <button class="remove-item" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        elements.cartItemsContainer.appendChild(cartItem);
    });
    
    updateCartSummary(subtotal);
}

function updateCartQuantity(itemIndex, newQuantity) {
    const item = state.cart[itemIndex];
    
    if (newQuantity < 1) {
        removeFromCart(itemIndex);
        return;
    }
    
    if (newQuantity > item.maxQuantity) {
        showToast(`Only ${item.maxQuantity} units available!`, 'warning');
        return;
    }
    
    item.quantity = newQuantity;
    
    // Update UI
    renderCart();
    updateCartCount();
    
    // Save to localStorage
    saveToLocalStorage();
}

function removeFromCart(itemIndex) {
    state.cart.splice(itemIndex, 1);
    
    // Update UI
    renderCart();
    updateCartCount();
    
    // Show message
    showToast('Item removed from cart');
    
    // Save to localStorage
    saveToLocalStorage();
}

function updateCartSummary(subtotal) {
    if (!elements.cartSubtotal || !elements.cartTotal) return;
    
    const deliveryFee = 2.50;
    const total = subtotal + deliveryFee;
    
    elements.cartSubtotal.textContent = `£${subtotal.toFixed(2)}`;
    elements.cartTotal.textContent = `£${total.toFixed(2)}`;
}

function updateCartCount() {
    if (!elements.cartCount) return;
    
    const totalItems = state.cart.reduce((total, item) => total + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
}

function processCheckout() {
    if (state.cart.length === 0) return;
    
    // Calculate total
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal + 2.50; // Delivery fee
    
    // Update stall revenue and product quantities
    state.cart.forEach(item => {
        const stall = state.stalls.find(s => s.id === item.stallId);
        if (stall) {
            // Update stall revenue
            stall.revenue += item.price * item.quantity;
            
            // Update product quantity and sold count
            const product = stall.products.find(p => p.id === item.productId);
            if (product) {
                product.quantity -= item.quantity;
                product.sold += item.quantity;
                
                // Record sale
                state.salesHistory.push({
                    id: state.nextSaleId++,
                    product: product.name,
                    stall: stall.name,
                    quantity: item.quantity,
                    amount: item.price * item.quantity,
                    time: new Date().toLocaleDateString('en-GB') + ' ' + 
                          new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
                });
            }
        }
    });
    
    // Set order details
    elements.orderId.textContent = state.nextOrderId.toString().padStart(4, '0');
    elements.orderTotal.textContent = `£${total.toFixed(2)}`;
    
    // Clear cart
    state.cart = [];
    
    // Update UI
    updateCartCount();
    
    // Close cart modal if open
    closeAllModals();
    
    // Open checkout modal
    openModal(elements.checkoutModal);
    
    // Update order ID for next time
    state.nextOrderId++;
    
    // Update analytics if open
    if (window.location.hash === '#analytics') {
        updateAnalytics();
        renderSalesTable();
        renderCharts();
    }
    
    // Save to localStorage
    saveToLocalStorage();
}

// ========== ANALYTICS ==========
function updateAnalytics() {
    if (!elements.totalItemsSold || !elements.totalRevenue || 
        !elements.activeStalls || !elements.avgOrderValue) return;
    
    // Calculate total items sold
    let totalItemsSold = 0;
    let totalRevenue = 0;
    
    state.stalls.forEach(stall => {
        stall.products.forEach(product => {
            totalItemsSold += product.sold || 0;
        });
        totalRevenue += stall.revenue;
    });
    
    // Calculate average order value
    const totalOrders = state.salesHistory.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // Update DOM
    elements.totalItemsSold.textContent = totalItemsSold;
    elements.totalRevenue.textContent = `£${totalRevenue.toFixed(2)}`;
    elements.activeStalls.textContent = state.stalls.length;
    elements.avgOrderValue.textContent = `£${avgOrderValue.toFixed(2)}`;
}

function renderSalesTable() {
    if (!elements.salesTableBody) return;
    
    elements.salesTableBody.innerHTML = '';
    
    // Show latest 10 sales
    const recentSales = [...state.salesHistory]
        .sort((a, b) => new Date(b.time) - new Date(a.time))
        .slice(0, 10);
    
    recentSales.forEach(sale => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${sale.product}</td>
            <td>${sale.stall}</td>
            <td>${sale.quantity}</td>
            <td>£${sale.amount.toFixed(2)}</td>
            <td>${sale.time}</td>
        `;
        elements.salesTableBody.appendChild(row);
    });
}

function renderCharts() {
    if (!elements.topProductsChart || !elements.revenueChart) return;
    
    // Top Products Chart (Simple text-based)
    let productSales = {};
    
    state.stalls.forEach(stall => {
        stall.products.forEach(product => {
            if (product.sold > 0) {
                productSales[product.name] = product.sold;
            }
        });
    });
    
    // Sort by sales
    const sortedProducts = Object.entries(productSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    elements.topProductsChart.innerHTML = '';
    
    if (sortedProducts.length === 0) {
        elements.topProductsChart.innerHTML = '<p>No sales data yet</p>';
    } else {
        sortedProducts.forEach(([product, sales]) => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.width = '100%';
            bar.style.marginBottom = '10px';
            
            const barFill = document.createElement('div');
            barFill.className = 'chart-bar-fill';
            barFill.style.width = `${(sales / sortedProducts[0][1]) * 100}%`;
            barFill.style.backgroundColor = 'var(--accent-color)';
            barFill.style.height = '20px';
            barFill.style.borderRadius = '4px';
            barFill.style.display = 'flex';
            barFill.style.alignItems = 'center';
            barFill.style.paddingLeft = '10px';
            barFill.style.color = 'white';
            barFill.style.fontWeight = 'bold';
            barFill.textContent = `${product}: ${sales} sold`;
            
            bar.appendChild(barFill);
            elements.topProductsChart.appendChild(bar);
        });
    }
    
    // Revenue by Stall Chart
    elements.revenueChart.innerHTML = '';
    
    if (state.stalls.length === 0) {
        elements.revenueChart.innerHTML = '<p>No stalls yet</p>';
    } else {
        state.stalls.forEach(stall => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.width = '100%';
            bar.style.marginBottom = '10px';
            
            // Find max revenue for scaling
            const maxRevenue = Math.max(...state.stalls.map(s => s.revenue));
            const percentage = maxRevenue > 0 ? (stall.revenue / maxRevenue) * 100 : 0;
            
            const barFill = document.createElement('div');
            barFill.className = 'chart-bar-fill';
            barFill.style.width = `${percentage}%`;
            barFill.style.backgroundColor = 'var(--secondary-color)';
            barFill.style.height = '20px';
            barFill.style.borderRadius = '4px';
            barFill.style.display = 'flex';
            barFill.style.alignItems = 'center';
            barFill.style.paddingLeft = '10px';
            barFill.style.color = 'white';
            barFill.style.fontWeight = 'bold';
            barFill.textContent = `${stall.name}: £${stall.revenue.toFixed(2)}`;
            
            bar.appendChild(barFill);
            elements.revenueChart.appendChild(bar);
        });
    }
}

// ========== UI UTILITIES ==========
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    const icon = elements.themeToggle.querySelector('i');
    const text = elements.themeToggle.querySelector('span');
    
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fas fa-sun';
        if (text) {
            text.textContent = ' Light Mode';
        }
    } else {
        icon.className = 'fas fa-moon';
        if (text) {
            text.textContent = ' Dark Mode';
        }
    }
}

// ========== START THE APPLICATION ==========
// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Make functions available globally for onclick attributes
window.addProductToStall = addProductToStall;
window.addToCart = addToCart;
window.addToCartFromFeatured = addToCartFromFeatured;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;