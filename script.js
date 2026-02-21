// Массив с товарами (катаны и оружие)
const products = [
    {
        id: 1,
        name: "Катана 'Дух Самурая'",
        description: "Клинок из стали Tamahagane, ручная ковка. Длина: 103 см.",
        price: 45000,
        image: "https://avatars.mds.yandex.net/i?id=2f97164c38e588e7113ec0e154d6d489_l-5879172-images-thumbs&n=13",
        badge: "Хит продаж"
    },
    {
        id: 2,
        name: "Вакидзаси 'Ночь в Киото'",
        description: "Короткий меч самурая. Идеален для ближнего боя и ката.",
        price: 28000,
        image: "https://forum.guns.ru/forums/icons/forum_pictures/034231/34231804_5834.jpg",
        badge: "Новинка"
    },
    {
        id: 3,
        name: "Танто 'Коготь тигра'",
        description: "Боевой нож самурая. Длина лезвия: 30 см. Чехол из натуральной кожи.",
        price: 15000,
        image: "https://cs2.livemaster.ru/storage/0e/57/0cf997bc0364c3544d3ad5b5bb4d--suveniry-i-podarki-tanto.jpg",
        badge: "Акция"
    },
    {
        id: 4,
        name: "Катана 'Бусидо'",
        description: "Копия меча легендарного мастера Мурамаса. Музейное качество.",
        price: 65000,
        image: "https://www.zabikers.co.za/wp-content/uploads/2019/06/Katana.png",
        badge: "Премиум"
    },
    {
        id: 5,
        name: "Нагината 'Ветер'",
        description: "Японское древковое оружие. Клинок из дамасской стали.",
        price: 55000,
        image: "https://static.wikia.nocookie.net/narutofanon/images/e/ec/Naginata.PNG.png/revision/latest/scale-to-width-down/1200?cb=20240503214038",
        badge: "Редкость"
    },
    {
        id: 6,
        name: "Кусаригама 'Смерть с небес'",
        description: "Серп с цепью. Оружие ниндзя. Полностью ручная работа.",
        price: 38000,
        image: "https://i.pinimg.com/736x/e8/36/87/e83687c45dadcb6dfca1974919869416.jpg",
        badge: "Эксклюзив"
    }
];

// Корзина (объект с товарами и количеством)
let cart = {};

// Элементы DOM
const productGrid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const contactForm = document.getElementById('contactForm');

// Загрузка товаров на страницу
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price.toLocaleString()} ₽</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">В корзину</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Добавление в корзину
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    
    if (cart[productId]) {
        cart[productId].quantity += 1;
    } else {
        cart[productId] = {
            ...product,
            quantity: 1
        };
    }
    
    updateCartCount();
    saveCartToStorage();
    showNotification(`Товар "${product.name}" добавлен в корзину`, 'success');
};

// Обновление счетчика корзины
function updateCartCount() {
    const totalCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
}

// Сохранение корзины в localStorage
function saveCartToStorage() {
    localStorage.setItem('samuraiCart', JSON.stringify(cart));
}

// Загрузка корзины из localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('samuraiCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Отображение корзины в модальном окне
function renderCartModal() {
    const cartItemsArray = Object.values(cart);
    
    if (cartItemsArray.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Корзина пуста. Выберите меч!</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cartItemsArray.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price.toLocaleString()} ₽</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})" style="background: #8b0000; color: white;">✕</button>
            </div>
        </div>
    `).join('');
    
    const total = cartItemsArray.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

// Изменение количества товара
window.changeQuantity = function(productId, delta) {
    if (cart[productId]) {
        cart[productId].quantity += delta;
        
        if (cart[productId].quantity <= 0) {
            delete cart[productId];
        }
        
        updateCartCount();
        saveCartToStorage();
        renderCartModal();
    }
};

// Удаление из корзины
window.removeFromCart = function(productId) {
    delete cart[productId];
    updateCartCount();
    saveCartToStorage();
    renderCartModal();
    showNotification('Товар удален из корзины', 'info');
};

// Показ уведомления
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Обработчики событий
cartToggle.addEventListener('click', () => {
    renderCartModal();
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

checkoutBtn.addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
        showNotification('Корзина пуста!', 'info');
        return;
    }
    
    alert('Спасибо за заказ! С вами свяжется менеджер для подтверждения.\n(Это демо-версия)');
    cart = {};
    updateCartCount();
    saveCartToStorage();
    cartModal.classList.remove('active');
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
    contactForm.reset();
});

// Плавная прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    loadCartFromStorage();
    
    // Добавляем стили для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});