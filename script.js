// script.js
// هذا الملف يحتوي على جميع الوظائف التفاعلية لجافاسكريبت

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // تهيئة القائمة المتنقلة
    initMobileMenu();
    
    // تهيئة تأثير التمرير على الهيدر
    initScrollEffects();
    
    // عرض المنتجات
    renderProducts();
    
    // عرض التعليقات
    renderTestimonials();
    
    // عرض الأسئلة الشائعة
    renderFAQ();
    
    // تهيئة نظام البحث
    initSearch();
    
    // تهيئة المنزلق (slider)
    initTestimonialsSlider();
    
    // تهيئة التمرير السلس
    initSmoothScrolling();
    
    // إضافة مستمعي الأحداث لأزرار التصفية
    initFilterButtons();
}

// إدارة القائمة المتنقلة
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
}

// تأثيرات التمرير
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        const floatingOrder = document.querySelector('.floating-order');
        
        // إضافة كلاس عند التمرير للهيدر
        if (window.scrollY > 100) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
        
        // إظهار زر الطلب العائم بعد التمرير لمسافة
        if (window.scrollY > 500) {
            floatingOrder.style.display = 'block';
        } else {
            floatingOrder.style.display = 'none';
        }
    });
}

// التمرير السلس للروابط
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // إغلاق القائمة المتنقلة إذا كانت مفتوحة
                const navMenu = document.querySelector('.nav-menu');
                const mobileToggle = document.querySelector('.mobile-toggle');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileToggle.querySelector('i').classList.add('fa-bars');
                    mobileToggle.querySelector('i').classList.remove('fa-times');
                }
            }
        });
    });
}

// عرض المنتجات في الشبكة
function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    // تصفية المنتجات حسب الفئة
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    // عرض رسالة إذا لم توجد منتجات
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--primary-gold); margin-bottom: 20px;"></i>
                <h3 style="color: var(--light-gray);">لم نعثر على منتجات تطابق بحثك</h3>
                <p style="color: var(--light-gray);">جرب استخدام كلمات بحث أخرى</p>
            </div>
        `;
        return;
    }
    
    // إنشاء بطاقة لكل منتج
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // إضافة مستمعي الأحداث للأزرار الجديدة
    attachProductEventListeners();
}

// إنشاء بطاقة منتج
function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.setAttribute('data-category', product.category);
    
    // إنشاء HTML الخاص ببطاقة المنتج
    productCard.innerHTML = generateProductHTML(product);
    
    // إزالة مؤشر التحميل بعد فترة
    setTimeout(() => {
        const loader = productCard.querySelector('.image-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 300);
        }
    }, 1000);
    
    return productCard;
}

// توليد HTML للمنتج
function generateProductHTML(product) {
    let badgeHTML = '';
    if (product.badge) {
        badgeHTML = `<div class="product-badge">${product.badge}</div>`;
    }
    
    // توليد النجوم للتقييم
    let ratingHTML = generateStarRating(product.rating);
    
    // نظام التقييمات التفاعلي
    let reviewHTML = '';
    if (product.reviews) {
        const totalReviews = Object.values(product.reviews.distribution).reduce((a, b) => a + b, 0);
        reviewHTML = `
            <div class="review-system">
                <div class="review-stats">
                    <div class="average-rating">${product.reviews.average}</div>
                    <div class="review-count">${product.reviews.count} تقييم</div>
                </div>
                <div class="star-distribution">
                    ${[5,4,3,2,1].map(star => {
                        const percentage = product.reviews.distribution[star] ? 
                            (product.reviews.distribution[star] / totalReviews * 100) : 0;
                        return `
                            <div class="star-row">
                                <div class="star-label">${star} نجوم</div>
                                <div class="star-bar">
                                    <div class="star-fill" style="width: ${percentage}%"></div>
                                </div>
                                <div class="star-percent">${Math.round(percentage)}%</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    // استخدام الصورة إذا كانت متاحة، وإلا استخدام الأيقونة
    const imageHTML = product.image ? 
        `<img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` :
        '';

    return `
        ${badgeHTML}
        <div class="product-image">
            <div class="image-loader">
                <div class="loader-spinner"></div>
            </div>
            ${imageHTML}
            <i class="fas fa-wine-bottle" style="display: ${product.image ? 'none' : 'flex'};"></i>
        </div>
        <div class="product-info">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            
            <div class="product-details">
                <div class="product-weight">
                    <i class="fas fa-weight-hanging"></i>
                    <span>${product.weight}</span>
                </div>
                <div class="product-origin">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${product.origin}</span>
                </div>
            </div>
            
            <div class="product-meta">
                <div class="product-price">
                    <span class="current-price">${product.price} ر.س</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice} ر.س</span>` : ''}
                </div>
                <div class="product-rating">
                    ${ratingHTML}
                </div>
            </div>
            
            ${reviewHTML}
            
            <div class="product-actions">
                <button class="btn-cart" data-id="${product.id}">أضف إلى السلة</button>
                <button class="btn-wishlist" data-id="${product.id}">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;
}

// توليد النجوم للتقييم
function generateStarRating(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    return starsHTML;
}

// الحصول على اسم الفئة بالعربية
function getCategoryName(category) {
    return CATEGORY_NAMES[category] || 'عام';
}

// إضافة مستمعي الأحداث لأزرار المنتجات
function attachProductEventListeners() {
    // أزرار إضافة إلى السلة
    document.querySelectorAll('.btn-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            showNotification(`تم إضافة ${product.name} إلى السلة`, 'success');
        });
    });
    
    // أزرار المفضلة
    document.querySelectorAll('.btn-wishlist').forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.classList.add('active');
                const productId = this.getAttribute('data-id');
                const product = products.find(p => p.id == productId);
                showNotification(`تم إضافة ${product.name} إلى المفضلة`, 'info');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.classList.remove('active');
            }
        });
    });
}

// تهيئة أزرار التصفية
function initFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // إضافة النشاط للزر المختار
            this.classList.add('active');
            
            // تصفية المنتجات
            const filter = this.getAttribute('data-filter');
            renderProducts(filter);
        });
    });
}

// عرض التعليقات
function renderTestimonials() {
    const testimonialsSlider = document.getElementById('testimonialsSlider');
    if (!testimonialsSlider) return;
    
    testimonialsSlider.innerHTML = '';
    
    // تقسيم التعليقات إلى 5 مجموعات (3 تعليقات لكل شريحة)
    const slides = [];
    for (let i = 0; i < testimonials.length; i += 3) {
        slides.push(testimonials.slice(i, i + 3));
    }
    
    // إنشاء الشرائح
    slides.forEach((slideTestimonials, slideIndex) => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-card';
        
        let testimonialsHTML = '';
        slideTestimonials.forEach(testimonial => {
            let ratingHTML = generateStarRating(testimonial.rating);
            
            testimonialsHTML += `
                <div class="testimonial-content" style="margin-bottom: 30px;">
                    <p class="testimonial-text">${testimonial.text}</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            ${testimonial.author.charAt(0)}
                        </div>
                        <div class="author-info">
                            <h4>${testimonial.author}</h4>
                            <p>${testimonial.location}</p>
                            <div class="testimonial-rating">
                                ${ratingHTML}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        slide.innerHTML = testimonialsHTML;
        testimonialsSlider.appendChild(slide);
    });
    
    // تحديث نقاط التحكم
    updateTestimonialDots(slides.length);
}

// تحديث نقاط التحكم للتعليقات
function updateTestimonialDots(slideCount) {
    const sliderControls = document.querySelector('.slider-controls');
    if (!sliderControls) return;
    
    sliderControls.innerHTML = '';
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('data-slide', i);
        sliderControls.appendChild(dot);
    }
}

// تهيئة منزلق التعليقات
function initTestimonialsSlider() {
    let currentTestimonialSlide = 0;
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    function showTestimonialSlide(n) {
        if (testimonialCards.length === 0) return;
        
        testimonialCards.forEach(card => {
            card.style.display = 'none';
        });
        
        document.querySelectorAll('.slider-dot').forEach(dot => {
            dot.classList.remove('active');
        });
        
        if (testimonialCards[n]) {
            testimonialCards[n].style.display = 'block';
            const dots = document.querySelectorAll('.slider-dot');
            if (dots[n]) {
                dots[n].classList.add('active');
            }
            currentTestimonialSlide = n;
        }
    }
    
    // إضافة مستمعي الأحداث لنقاط التحكم
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('slider-dot')) {
            const slideIndex = parseInt(e.target.getAttribute('data-slide'));
            showTestimonialSlide(slideIndex);
        }
    });
    
    // التمرير التلقائي للتعليقات
    setInterval(() => {
        if (testimonialCards.length > 0) {
            currentTestimonialSlide = (currentTestimonialSlide + 1) % testimonialCards.length;
            showTestimonialSlide(currentTestimonialSlide);
        }
    }, APP_CONFIG.autoSlideInterval);
    
    // عرض الشريحة الأولى
    setTimeout(() => {
        if (testimonialCards.length > 0) {
            showTestimonialSlide(0);
        }
    }, 100);
}

// عرض الأسئلة الشائعة
function renderFAQ() {
    const faqContainer = document.getElementById('faqContainer');
    if (!faqContainer) return;
    
    faqContainer.innerHTML = '';
    
    faqItems.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <div class="faq-question">
                <span>${faq.question}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        `;
        faqContainer.appendChild(faqItem);
    });
    
    // إضافة مستمعي الأحداث للأسئلة
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // إغلاق جميع العناصر الأخرى
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // فتح العنصر الحالي إذا لم يكن نشطًا
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// تهيئة نظام البحث
function initSearch() {
    const searchBoxes = document.querySelectorAll('.search-box');
    searchBoxes.forEach(box => {
        box.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            if (searchTerm.length > 2) {
                // البحث في المنتجات
                const filtered = products.filter(product => 
                    product.name.toLowerCase().includes(searchTerm) ||
                    product.description.toLowerCase().includes(searchTerm) ||
                    product.origin.toLowerCase().includes(searchTerm) ||
                    getCategoryName(product.category).toLowerCase().includes(searchTerm)
                );
                renderFilteredProducts(filtered);
            } else if (searchTerm.length === 0) {
                // إعادة عرض جميع المنتجات إذا كان البحث فارغًا
                renderProducts('all');
            }
        });
    });
}

// عرض المنتجات المصفاة
function renderFilteredProducts(filteredProducts) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--primary-gold); margin-bottom: 20px;"></i>
                <h3 style="color: var(--light-gray);">لم نعثر على منتجات تطابق بحثك</h3>
                <p style="color: var(--light-gray);">جرب استخدام كلمات بحث أخرى</p>
            </div>
        `;
        return;
    }
    
    // عرض المنتجات المصفاة
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // إعادة إضافة مستمعي الأحداث
    attachProductEventListeners();
}

// نظام الإشعارات المحسن
function showNotification(message, type = 'success') {
    const notificationContainer = document.getElementById('notificationContainer');
    if (!notificationContainer) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    if (type === 'info') icon = 'fa-info-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    notificationContainer.appendChild(notification);
    
    // إزالة الإشعار بعد المدة المحددة
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            if (notificationContainer.contains(notification)) {
                notificationContainer.removeChild(notification);
            }
        }, 300);
    }, APP_CONFIG.notificationDuration);
}