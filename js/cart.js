// افزودن به سبد خرید
function addToCart(carId) {
    const car = carsData.find(c => c.id === carId);
    
    cart.push({
        id: car.id,
        name: car.name,
        price: car.price,
        type: 'car',
        quantity: 1
    });
    
    saveCart();
    updateCartCount();
    
    // انیمیشن
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.classList.add('animate-ping');
    setTimeout(() => cartBtn.classList.remove('animate-ping'), 1000);
    
    alert('محصول به سبد خرید اضافه شد!');
}

// افزودن محصول جانبی
function addProductToCart(name, price) {
    cart.push({
        id: Date.now(),
        name: name,
        price: price,
        type: 'product',
        quantity: 1
    });
    
    saveCart();
    updateCartCount();
    closeModal();
}

// بارگذاری آیتم‌های سبد خرید
function loadCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-shopping-cart text-4xl mb-4"></i>
                <p>سبد خرید شما خالی است</p>
            </div>
        `;
        cartTotal.textContent = '0 تومان';
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = '';
    
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        
        const itemElement = `
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div class="flex items-center">
                    <div class="w-12 h-12 rounded-lg ${item.type === 'car' ? 'bg-blue-100' : 'bg-green-100'} flex items-center justify-center ml-3">
                        <i class="fas ${item.type === 'car' ? 'fa-car' : 'fa-box'} ${item.type === 'car' ? 'text-blue-600' : 'text-green-600'}"></i>
                    </div>
                    <div>
                        <h4 class="font-bold">${item.name}</h4>
                        <p class="text-gray-600 text-sm">${item.price.toLocaleString('fa-IR')} تومان</p>
                    </div>
                </div>
                <div class="text-right">
                    <div class="text-lg font-bold text-blue-600">
                        ${(item.price * item.quantity).toLocaleString('fa-IR')} تومان
                    </div>
                    <div class="flex items-center space-x-2 space-x-reverse mt-2">
                        <button onclick="updateQuantity(${index}, ${item.quantity - 1})" class="w-6 h-6 bg-gray-200 rounded">
                            <i class="fas fa-minus text-xs"></i>
                        </button>
                        <span class="font-bold">${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, ${item.quantity + 1})" class="w-6 h-6 bg-gray-200 rounded">
                            <i class="fas fa-plus text-xs"></i>
                        </button>
                        <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 mr-2">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        cartItems.innerHTML += itemElement;
    });
    
    cartTotal.textContent = total.toLocaleString('fa-IR') + ' تومان';
}

// به‌روزرسانی تعداد
function updateQuantity(index, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }
    
    cart[index].quantity = newQuantity;
    saveCart();
    loadCartItems();
    updateCartCount();
}

// حذف از سبد خرید
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    loadCartItems();
    updateCartCount();
}

// خالی کردن سبد خرید
document.getElementById('clearCart')?.addEventListener('click', () => {
    if (confirm('آیا از خالی کردن سبد خرید مطمئن هستید؟')) {
        cart = [];
        saveCart();
        loadCartItems();
        updateCartCount();
    }
});

// ذخیره سبد خرید در localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// به‌روزرسانی شمارنده سبد خرید
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    
    if (count === 0) {
        document.getElementById('cartCount').classList.add('hidden');
    } else {
        document.getElementById('cartCount').classList.remove('hidden');
    }
}