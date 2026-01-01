// مقداردهی اولیه
document.addEventListener('DOMContentLoaded', function() {
    loadCars();
    setupEventListeners();
    updateCartCount();
});

// بارگذاری خودروها
function loadCars() {
    const carsGrid = document.getElementById('carsGrid');
    carsGrid.innerHTML = '';
    
    carsData.forEach(car => {
        const carCard = `
            <div class="car-card bg-white rounded-2xl shadow-lg overflow-hidden slide-in" data-category="${car.category}">
                <div class="h-48 bg-gradient-to-br ${car.color} flex items-center justify-center">
                    <i class="fas fa-car text-white/50 text-8xl"></i>
                </div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h3 class="text-xl font-bold">${car.name}</h3>
                            <p class="text-gray-600 text-sm mt-1">${car.description}</p>
                        </div>
                        <span class="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                            ${car.year}
                        </span>
                    </div>
                    
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <div class="text-2xl font-bold text-blue-600">
                                ${car.price.toLocaleString('fa-IR')} تومان
                            </div>
                            <div class="text-sm text-gray-500 mt-1">
                                ${getCategoryName(car.category)}
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex space-x-3 space-x-reverse">
                        <button onclick="viewCarDetails(${car.id})" 
                                class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center">
                            <i class="fas fa-eye ml-2"></i>
                            مشاهده
                        </button>
                        <button onclick="addToCart(${car.id})" 
                                class="flex-1 bg-green-100 text-green-600 py-2 rounded-lg hover:bg-green-200 transition flex items-center justify-center">
                            <i class="fas fa-cart-plus ml-2"></i>
                            افزودن
                        </button>
                    </div>
                </div>
            </div>
        `;
        carsGrid.innerHTML += carCard;
    });
}

// تنظیم رویدادها
function setupEventListeners() {
    // منوی موبایل
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.style.transform = 'translateX(0)';
    });
    
    closeMenu.addEventListener('click', () => {
        mobileMenu.style.transform = 'translateX(100%)';
    });

    // مودال سبد خرید
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    
    cartBtn.addEventListener('click', () => {
        cartModal.classList.remove('hidden');
        loadCartItems();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.add('hidden');
    });

    // مودال ورود
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeLogin = document.getElementById('closeLogin');
    
    loginBtn.addEventListener('click', () => {
        loginModal.classList.remove('hidden');
    });
    
    closeLogin.addEventListener('click', () => {
        loginModal.classList.add('hidden');
    });

    // اسلایدر
    const prevSlide = document.getElementById('prevSlide');
    const nextSlide = document.getElementById('nextSlide');
    const slider = document.getElementById('featuredSlider').querySelector('.flex');
    let slideIndex = 0;
    
    nextSlide.addEventListener('click', () => {
        slideIndex = (slideIndex + 1) % 3;
        updateSlider();
    });
    
    prevSlide.addEventListener('click', () => {
        slideIndex = (slideIndex - 1 + 3) % 3;
        updateSlider();
    });
    
    function updateSlider() {
        const translateX = slideIndex * (100 / 3);
        slider.style.transform = `translateX(-${translateX}%)`;
    }

    // فیلتر دسته‌بندی
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const category = btn.dataset.category;
            filterCars(category);
        });
    });
}

// فیلتر خودروها
function filterCars(category) {
    const carCards = document.querySelectorAll('.car-card');
    
    carCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            card.classList.add('slide-in');
        } else {
            card.style.display = 'none';
            card.classList.remove('slide-in');
        }
    });
    
    // انیمیشن اسکرول
    document.querySelector('#carsGrid').scrollIntoView({ behavior: 'smooth' });
}

// مشاهده جزئیات خودرو
function viewCarDetails(carId) {
    const car = carsData.find(c => c.id === carId);
    
    const modal = `
        <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div class="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div class="p-8">
                    <button onclick="closeModal()" class="absolute left-6 top-6 text-2xl">×</button>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <div class="bg-gradient-to-br ${car.color} h-64 rounded-2xl flex items-center justify-center">
                                <i class="fas fa-car text-white/50 text-9xl"></i>
                            </div>
                            <div class="grid grid-cols-3 gap-4 mt-4">
                                <div class="bg-gray-100 p-3 rounded-lg text-center">
                                    <i class="fas fa-calendar text-blue-600"></i>
                                    <p class="text-sm mt-1">سال تولید</p>
                                    <p class="font-bold">${car.year}</p>
                                </div>
                                <div class="bg-gray-100 p-3 rounded-lg text-center">
                                    <i class="fas fa-tag text-green-600"></i>
                                    <p class="text-sm mt-1">دسته‌بندی</p>
                                    <p class="font-bold">${getCategoryName(car.category)}</p>
                                </div>
                                <div class="bg-gray-100 p-3 rounded-lg text-center">
                                    <i class="fas fa-check-circle text-purple-600"></i>
                                    <p class="text-sm mt-1">وضعیت</p>
                                    <p class="font-bold">جدید</p>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h2 class="text-3xl font-bold mb-4">${car.name}</h2>
                            <p class="text-gray-600 mb-6">${car.description}</p>
                            
                            <div class="mb-6">
                                <h3 class="text-xl font-bold mb-3">مشخصات فنی:</h3>
                                <ul class="space-y-2 text-gray-700">
                                    <li class="flex justify-between">
                                        <span>موتور:</span>
                                        <span>V6 توربو</span>
                                    </li>
                                    <li class="flex justify-between">
                                        <span>قدرت:</span>
                                        <span>350 اسب بخار</span>
                                    </li>
                                    <li class="flex justify-between">
                                        <span>گیربکس:</span>
                                        <span>8 دنده اتوماتیک</span>
                                    </li>
                                    <li class="flex justify-between">
                                        <span>سوخت:</span>
                                        <span>بنزین</span>
                                    </li>
                                </ul>
                            </div>
                            
                            <div class="text-3xl font-bold text-blue-600 mb-6">
                                ${car.price.toLocaleString('fa-IR')} تومان
                            </div>
                            
                            <div class="flex space-x-3 space-x-reverse">
                                <button onclick="addToCart(${car.id})" 
                                        class="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition flex items-center justify-center">
                                    <i class="fas fa-cart-plus ml-2"></i>
                                    افزودن به سبد خرید
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modal);
}

function closeModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black\\/50');
    if (modal) modal.remove();
}

// تبدیل کد دسته‌بندی به نام فارسی
function getCategoryName(category) {
    const categories = {
        'suv': 'شاسی‌بلند',
        'sport': 'سوپراسپرت',
        'offroad': 'آفرود',
        'coupe': 'کوپه'
    };
    return categories[category] || category;
}

// نمایش جزئیات محصولات
function showProductDetails(type) {
    const products = {
        'tires': {
            title: 'لاستیک‌های گودیر',
            items: [
                { name: 'لاستیک 225/45R17', price: 4200000 },
                { name: 'لاستیک 235/55R18', price: 5500000 },
                { name: 'لاستیک 245/40R19', price: 6800000 }
            ]
        },
        'oil': {
            title: 'روغن موتور',
            items: [
                { name: 'روغن موتور 5W-30', price: 850000 },
                { name: 'روغن موتور 0W-20', price: 950000 },
                { name: 'روغن موتور 10W-40', price: 750000 }
            ]
        },
        'accessories': {
            title: 'لوازم جانبی',
            items: [
                { name: 'صندوق عقب', price: 1500000 },
                { name: 'کاور خودرو', price: 850000 },
                { name: 'دزدگیر', price: 1200000 }
            ]
        }
    };
    
    const product = products[type];
    
    const modal = `
        <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
                <div class="p-8">
                    <button onclick="closeModal()" class="absolute left-6 top-6 text-2xl">×</button>
                    
                    <h2 class="text-3xl font-bold mb-6">${product.title}</h2>
                    
                    <div class="space-y-4">
                        ${product.items.map(item => `
                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <h4 class="font-bold">${item.name}</h4>
                                    <p class="text-gray-600 text-sm">کیفیت عالی - گارانتی 2 ساله</p>
                                </div>
                                <div class="text-right">
                                    <div class="text-xl font-bold text-blue-600">${item.price.toLocaleString('fa-IR')} تومان</div>
                                    <button onclick="addProductToCart('${item.name}', ${item.price})" 
                                            class="mt-2 bg-blue-600 text-white px-4 py-1 rounded-lg text-sm hover:bg-blue-700 transition">
                                        افزودن
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modal);
}