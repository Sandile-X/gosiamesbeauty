// Main JavaScript for Gosiame's Beauty Glam Website

// Cache DOM elements
const navbar = document.querySelector('nav');
const mobileMenu = document.getElementById('mobileMenu');

// Optimized Sticky Navbar with debouncing
let scrollTimeout;
window.addEventListener('scroll', function() {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar?.classList.add('sticky');
        } else {
            navbar?.classList.remove('sticky');
        }
    });
}, { passive: true });

// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu?.classList.toggle('hidden');
}

// Booking Form WhatsApp Integration
function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const date = formData.get('date');
        const time = formData.get('time');
        const service = formData.get('service');
        const notes = formData.get('notes') || 'No special requests';
        
        // Format the message
        const message = `🌸 *New Booking Request* 🌸
        
👤 *Name:* ${name}
📞 *Phone:* ${phone}
📅 *Date:* ${date}
⏰ *Time:* ${time}
💅 *Service:* ${service}
📝 *Notes:* ${notes}

Thank you for choosing Gosiame's Beauty Glam! ✨`;
        
        // WhatsApp URL
        const whatsappNumber = "27820987307";
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        this.reset();
    });
}

// Success message function
function showSuccessMessage() {
    const button = document.querySelector('#bookingForm button[type="submit"]');
    if (!button) return;
    
    const originalContent = button.innerHTML;
    
    button.innerHTML = `
        <span class="flex items-center justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Booking Sent!
        </span>
    `;
    
    button.disabled = true;
    button.classList.add('bg-green-500', 'hover:bg-green-500');
    
    setTimeout(() => {
        button.innerHTML = originalContent;
        button.disabled = false;
        button.classList.remove('bg-green-500', 'hover:bg-green-500');
    }, 3000);
}

// Scroll to booking section
function scrollToBooking() {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Testimonial Carousel (Alpine.js component)
function testimonialCarousel() {
    return {
        currentSlide: 0,
        totalSlides: [1, 2, 3], // Array representing 3 slides
        autoPlayInterval: null,
        
        init() {
            this.startAutoPlay();
        },
        
        nextSlide() {
            this.currentSlide = (this.currentSlide + 1) % this.totalSlides.length;
            this.resetAutoPlay();
        },
        
        previousSlide() {
            this.currentSlide = this.currentSlide === 0 ? this.totalSlides.length - 1 : this.currentSlide - 1;
            this.resetAutoPlay();
        },
        
        goToSlide(index) {
            this.currentSlide = index;
            this.resetAutoPlay();
        },
        
        startAutoPlay() {
            this.autoPlayInterval = setInterval(() => {
                this.nextSlide();
            }, 5000);
        },
        
        resetAutoPlay() {
            clearInterval(this.autoPlayInterval);
            this.startAutoPlay();
        }
    }
}

// Shopping Cart
let cart = [];

function addToCart(productName, price, button) {
    const priceNumber = parseFloat(price.replace('R', ''));
    
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: priceNumber,
            quantity: 1
        });
    }
    
    // Update cart display
    updateCartDisplay();
    
    // Button animation
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.classList.add('bg-green-500', 'hover:bg-green-500');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('bg-green-500', 'hover:bg-green-500');
    }, 1500);
}

function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        if (cartCount > 0) {
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
    }
}

function toggleCart() {
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.classList.toggle('hidden');
        if (!cartModal.classList.contains('hidden')) {
            renderCartItems();
        }
    }
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItemsContainer || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-8 text-gray-400">
                <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <p>Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = 'R0';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="flex items-center justify-between py-4 border-b border-charcoal-600">
            <div class="flex-1">
                <h4 class="text-white font-semibold">${item.name}</h4>
                <p class="text-pink-400 text-sm">R${item.price}</p>
            </div>
            <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-2">
                    <button onclick="updateQuantity(${index}, -1)" class="w-8 h-8 bg-charcoal-600 rounded-full text-white hover:bg-pink-500 transition-colors">−</button>
                    <span class="text-white w-8 text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)" class="w-8 h-8 bg-charcoal-600 rounded-full text-white hover:bg-pink-500 transition-colors">+</button>
                </div>
                <button onclick="removeFromCart(${index})" class="text-red-400 hover:text-red-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `R${total.toFixed(2)}`;
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartDisplay();
    renderCartItems();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    renderCartItems();
}

function checkoutCart() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => `${item.quantity}x ${item.name} - R${(item.price * item.quantity).toFixed(2)}`).join('%0A');
    
    const message = `🛍️ *New Order* 🛍️%0A%0A${items}%0A%0A💰 *Total:* R${total.toFixed(2)}%0A%0APlease confirm my order. Thank you! ✨`;
    
    const whatsappNumber = "27820987307";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after checkout
    cart = [];
    updateCartDisplay();
    toggleCart();
}

// Gallery Filter Functionality
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.gallery-filter');
    
    // Update button states
    buttons.forEach(btn => {
        btn.classList.remove('active', 'bg-pink-500');
        btn.classList.add('bg-charcoal-700');
    });
    
    if (event?.target) {
        event.target.classList.remove('bg-charcoal-700');
        event.target.classList.add('active', 'bg-pink-500');
    }
    
    // Filter items with animation
    items.forEach((item, index) => {
        if (category === 'all' || item.classList.contains(category)) {
            item.style.display = 'block';
            item.style.animation = `fadeInScale 0.6s ease forwards ${index * 0.1}s`;
        } else {
            item.style.animation = 'fadeOutScale 0.3s ease forwards';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Lightbox Functions
let currentService = '';

function openLightbox(imageSrc, title, description) {
    currentService = title;
    const modal = document.getElementById('lightboxModal');
    const image = document.getElementById('lightboxImage');
    const titleEl = document.getElementById('lightboxTitle');
    const descEl = document.getElementById('lightboxDescription');
    
    if (!modal || !image || !titleEl || !descEl) return;
    
    image.src = imageSrc;
    image.alt = title;
    titleEl.textContent = title;
    descEl.textContent = description;
    
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add fade in animation
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;
    
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

function bookFromLightbox() {
    closeLightbox();
    bookService(currentService);
}

function bookService(serviceName) {
    // Scroll to booking form and pre-fill service
    const bookingSection = document.getElementById('booking');
    const serviceSelect = document.getElementById('service');
    
    if (!bookingSection || !serviceSelect) return;
    
    bookingSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    
    // Pre-select the service after scroll
    setTimeout(() => {
        const options = serviceSelect.options;
        for (let i = 0; i < options.length; i++) {
            if (options[i].text.toLowerCase().includes(serviceName.toLowerCase().split(' ')[0])) {
                serviceSelect.selectedIndex = i;
                serviceSelect.dispatchEvent(new Event('change'));
                break;
            }
        }
        
        // Highlight the service field
        serviceSelect.style.borderColor = '#f472b6';
        serviceSelect.style.boxShadow = '0 0 10px rgba(244, 114, 182, 0.3)';
        
        setTimeout(() => {
            serviceSelect.style.borderColor = '';
            serviceSelect.style.boxShadow = '';
        }, 2000);
    }, 800);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize booking form
    initBookingForm();
    
    // Smooth scrolling for anchor links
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
    
    // Optimized parallax effect with throttling
    let parallaxTimeout;
    window.addEventListener('scroll', () => {
        if (parallaxTimeout) {
            window.cancelAnimationFrame(parallaxTimeout);
        }
        
        parallaxTimeout = window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');
            const speed = 0.5;
            
            parallaxElements.forEach(element => {
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }, { passive: true });
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });
    
    // Add click handlers for product buttons using event delegation
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.addEventListener('click', function(e) {
            const button = e.target.closest('button');
            if (button && button.textContent.trim() === 'Add to Cart') {
                e.preventDefault();
                const productCard = button.closest('.group');
                const productName = productCard?.querySelector('h3')?.textContent.trim();
                const productPrice = productCard?.querySelector('.text-pink-400')?.textContent.trim();
                
                if (productName && productPrice) {
                    addToCart(productName, productPrice, button);
                }
            }
        });
    }
});

// Close lightbox on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
        closeGalleryLightbox();
    }
});

// Handle lightbox outside click
document.getElementById('lightboxModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

document.getElementById('gallery-lightbox')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeGalleryLightbox();
    }
});

// Intersection Observer for scroll animations - Optimized
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const elementsToObserve = document.querySelectorAll('.gallery-item, .product-card, .testimonial-card');
    elementsToObserve.forEach(el => observer.observe(el));
});

// Performance optimization - Lazy load images (removed duplicate)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.addEventListener('DOMContentLoaded', () => {
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    });
}

// Gallery Lightbox with Horizontal Carousel
const galleryItems = [
    { type: 'image', src: 'assets/images/gal1.jpg', alt: 'Glam moment 1' },
    { type: 'video', src: 'assets/images/galvid (1).mp4', alt: 'Beauty transformation video' },
    { type: 'image', src: 'assets/images/gal2.jpg', alt: 'Beauty makeover' },
    { type: 'image', src: 'assets/images/gal3.jpg', alt: 'Makeup artistry' },
    { type: 'video', src: 'assets/images/galvid (2).mp4', alt: 'Behind the scenes video' },
    { type: 'image', src: 'assets/images/gal4.jpg', alt: 'Glam transformation' }
];

let currentGalleryIndex = 0;

function openGalleryLightbox(index) {
    currentGalleryIndex = index;
    const lightbox = document.getElementById('gallery-lightbox');
    
    if (!lightbox) {
        console.error('Gallery lightbox element not found');
        return;
    }
    
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
    
    renderGalleryItem();
}

function closeGalleryLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = ''; // Restore scroll
    
    // Pause any playing videos
    const video = document.querySelector('#gallery-lightbox video');
    if (video) {
        video.pause();
    }
}

function nextGalleryItem() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
    renderGalleryItem();
}

function prevGalleryItem() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
    renderGalleryItem();
}

function renderGalleryItem() {
    const container = document.getElementById('gallery-lightbox-content');
    const item = galleryItems[currentGalleryIndex];
    
    if (!container) return;
    
    if (item.type === 'image') {
        container.innerHTML = `
            <img src="${item.src}" 
                 alt="${item.alt}" 
                 class="max-w-full max-h-full object-contain rounded-2xl shadow-2xl">
        `;
    } else if (item.type === 'video') {
        container.innerHTML = `
            <video class="max-w-full max-h-full rounded-2xl shadow-2xl" 
                   controls 
                   autoplay 
                   loop 
                   muted
                   playsinline
                   webkit-playsinline
                   preload="auto">
                <source src="${item.src}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        `;
    }
    
    // Update counter
    const counter = document.getElementById('gallery-counter');
    if (counter) {
        counter.textContent = `${currentGalleryIndex + 1} / ${galleryItems.length}`;
    }
}

// Keyboard navigation for gallery - Optimized
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox || lightbox.classList.contains('hidden')) return;
    
    switch(e.key) {
        case 'ArrowRight':
            nextGalleryItem();
            break;
        case 'ArrowLeft':
            prevGalleryItem();
            break;
        case 'Escape':
            closeGalleryLightbox();
            break;
    }
});

// Touch swipe support for mobile - Optimized
let touchStartX = 0;
let touchEndX = 0;

function handleSwipe() {
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff < 0) {
            nextGalleryItem(); // Swipe left
        } else {
            prevGalleryItem(); // Swipe right
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) {
        lightbox.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        lightbox.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
    
    // Service lightbox handlers
    const serviceLightbox = document.getElementById('lightboxModal');
    if (serviceLightbox) {
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !serviceLightbox.classList.contains('hidden')) {
                closeLightbox();
            }
        });
        
        // Close when clicking outside the modal content
        serviceLightbox.addEventListener('click', (e) => {
            if (e.target === serviceLightbox) {
                closeLightbox();
            }
        });
    }
});