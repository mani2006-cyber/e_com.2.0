// DOM Elements
const dashboardBtn = document.getElementById('dashboardBtn');
const productsBtn = document.getElementById('productsBtn');
const ordersBtn = document.getElementById('ordersBtn');
const logoutBtn = document.getElementById('logoutBtn');
const addProductBtn = document.getElementById('addProductBtn');

// Modals
const productModal = document.getElementById('productModal');
const orderModal = document.getElementById('orderModal');

// Forms
const productForm = document.getElementById('productForm');
const orderStatusSelect = document.getElementById('orderStatus');

// State
let currentUser = null;
let currentOrderId = null;

// Event Listeners
dashboardBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection('dashboard');
});

productsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection('products');
});

ordersBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection('orders');
});

logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleLogout();
});

addProductBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showModal(productModal);
});

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// Close buttons in modals
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').style.display = 'none';
    });
});

// Form submissions
productForm.addEventListener('submit', handleProductSubmit);
orderStatusSelect.addEventListener('change', handleOrderFilter);

// UI Functions
function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(section => {
        section.classList.add('hidden');
    });
    
    document.getElementById(sectionId).classList.remove('hidden');
    
    // Load section data
    switch (sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders();
            break;
    }
}



function handleOrderFilter() {
    loadOrders(this.value);
}

function showModal(modal) {
    modal.style.display = 'block';
}



// Initial load
showSection('dashboard');