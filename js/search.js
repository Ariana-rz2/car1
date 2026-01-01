// جستجوی پیشرفته
document.getElementById('searchInput')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (searchTerm.length < 2) {
        document.getElementById('searchResults')?.remove();
        return;
    }
    
    showSearchResults(searchTerm);
});

function showSearchResults(searchTerm) {
    // حذف نتایج قبلی
    document.getElementById('searchResults')?.remove();
    
    // جستجو در خودروها
    const carResults = carsData.filter(car => 
        car.name.toLowerCase().includes(searchTerm) ||
        car.description.toLowerCase().includes(searchTerm) ||
        car.category.includes(searchTerm)
    );
    
    // جستجو در محصولات
    const productResults = [
        'لاستیک گودیر',
        'روغن موتور',
        'روغن ترمز',
        'آب رادیاتور',
        'صندوق عقب',
        'کاور خودرو'
    ].filter(product => 
        product.toLowerCase().includes(searchTerm)
    );
    
    if (carResults.length === 0 && productResults.length === 0) return;
    
    // ایجاد باکس نتایج
    const resultsHTML = `
        <div id="searchResults" class="absolute top-full mt-2 w-full bg-white shadow-2xl rounded-2xl p-4 z-40 border border-gray-200">
            <div class="max-h-96 overflow-y-auto">
                ${carResults.length > 0 ? `
                    <h3 class="font-bold mb-3 text-gray-700">خودروها</h3>
                    <div class="space-y-2 mb-4">
                        ${carResults.slice(0, 5).map(car => `
                            <a href="#" onclick="viewCarDetails(${car.id}); return false;" 
                               class="flex items-center p-2 hover:bg-blue-50 rounded-lg transition">
                                <div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center ml-3">
                                    <i class="fas fa-car text-blue-600"></i>
                                </div>
                                <div>
                                    <div class="font-medium">${car.name}</div>
                                    <div class="text-sm text-gray-600">${car.price.toLocaleString('fa-IR')} تومان</div>
                                </div>
                            </a>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${productResults.length > 0 ? `
                    <h3 class="font-bold mb-3 text-gray-700">لوازم جانبی</h3>
                    <div class="space-y-2">
                        ${productResults.slice(0, 5).map(product => `
                            <div class="flex items-center p-2 hover:bg-green-50 rounded-lg transition">
                                <div class="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center ml-3">
                                    <i class="fas fa-box text-green-600"></i>
                                </div>
                                <div>
                                    <div class="font-medium">${product}</div>
                                    <div class="text-sm text-gray-600">از 500,000 تومان</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.querySelector('.relative.w-full').insertAdjacentHTML('beforeend', resultsHTML);
}

// بستن نتایج با کلیک خارج
document.addEventListener('click', function(e) {
    if (!e.target.closest('#searchResults') && !e.target.closest('#searchInput')) {
        document.getElementById('searchResults')?.remove();
    }
});