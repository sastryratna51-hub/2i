// Main JavaScript for designz Scope Website

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    loadContent();
    setupEventListeners();
});

// Initialize page-specific functionality
function initializePage() {
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'about':
            initializeAboutPage();
            break;
        case 'services':
            initializeServicesPage();
            break;
        case 'gallery':
            initializeGalleryPage();
            break;
        case 'staff':
            initializeStaffPage();
            break;
        case 'contact':
            initializeContactPage();
            break;
        case 'tenders':
            initializeTendersPage();
            break;
    }
}

// Get current page
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page || 'index';
}

// Load content from data
function loadContent() {
    const currentPage = getCurrentPage();
    
    if (currentPage === 'index' || currentPage === '') {
        loadBanners();
        loadHomeServices();
        loadSmallGallery();
    } else if (currentPage === 'services') {
        loadAllServices();
    } else if (currentPage === 'gallery') {
        loadGalleryPage();
    } else if (currentPage === 'staff') {
        loadStaffPage();
    }
}

// Initialize home page
function initializeHomePage() {
    // Banner auto-slide
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds
    
    window.nextBanner = function() {
        const slides = document.querySelectorAll('.banner-slide');
        if (slides.length > 0) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
    };
    
    window.previousBanner = function() {
        const slides = document.querySelectorAll('.banner-slide');
        if (slides.length > 0) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
        }
    };
    
    // Auto-slide functionality
    setInterval(() => {
        nextBanner();
    }, slideInterval);
}

// Load banners
function loadBanners() {
    const banners = getBanners();
    const bannerContainer = document.getElementById('bannerSlides');
    
    if (!bannerContainer || !banners || banners.length === 0) return;
    
    bannerContainer.innerHTML = '';
    
    banners.forEach((banner, index) => {
        const slide = document.createElement('div');
        slide.className = `banner-slide ${index === 0 ? 'active' : ''}`;
        
        slide.innerHTML = `
            <img src="${banner.image}" alt="${banner.title}" onerror="this.src='https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg?auto=compress&cs=tinysrgb&w=1360&h=550&fit=crop'">
            <div class="banner-content">
                <h2>${banner.title}</h2>
                <p>${banner.description}</p>
            </div>
        `;
        
        bannerContainer.appendChild(slide);
    });
}

// Load home services (first 4)
function loadHomeServices() {
    const services = getServices();
    const servicesContainer = document.getElementById('servicesGrid');
    
    if (!servicesContainer || !services) return;

    const homeServices = services.slice(0, 4); // Only first 4 for home page
    
    servicesContainer.innerHTML = '';
    
    homeServices.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card fade-in';
        
        serviceCard.innerHTML = `
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        
        servicesContainer.appendChild(serviceCard);
    });
}

// Load all services (for services page)
function loadAllServices() {
    const services = getServices();
    const servicesContainer = document.getElementById('allServicesGrid');
    
    if (!servicesContainer || !services || services.length === 0) return;
    
    servicesContainer.innerHTML = '';
    
    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card fade-in';
        
        serviceCard.innerHTML = `
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        
        servicesContainer.appendChild(serviceCard);
    });
}

// Load small gallery (for home page)
function loadSmallGallery() {
    const gallery = getGallery();
    const galleryContainer = document.getElementById('galleryScroller');
    
    if (!galleryContainer || !gallery || gallery.length === 0) return;
    
    galleryContainer.innerHTML = '';
    
    gallery.slice(0, 6).forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" 
                 onerror="this.src='https://images.pexels.com/photos/3862061/pexels-photo-3862061.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'"
                 title="${item.title}">
        `;
        
        galleryItem.addEventListener('click', () => {
            window.location.href = 'gallery.html';
        });
        
        galleryContainer.appendChild(galleryItem);
    });
}

// Initialize services page
function initializeServicesPage() {
    // Services are loaded in loadContent()
}

// Initialize gallery page
function initializeGalleryPage() {
    // Gallery modal functionality will be in gallery.js
}

// Load gallery page
function loadGalleryPage() {
    const gallery = getGallery();
    const galleryContainer = document.getElementById('galleryGrid');
    
    if (!galleryContainer || !gallery || gallery.length === 0) return;
    
    galleryContainer.innerHTML = '';
    
    gallery.forEach(item => {
        const galleryCard = document.createElement('div');
        galleryCard.className = 'gallery-card fade-in';
        
        galleryCard.innerHTML = `
            <img src="${item.image}" alt="${item.title}" 
                 onerror="this.src='https://images.pexels.com/photos/3862061/pexels-photo-3862061.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'">
            <div class="gallery-card-content">
                <h3>${item.title}</h3>
            </div>
        `;
        
        galleryCard.addEventListener('click', () => {
            openGalleryModal(item.image, item.title);
        });
        
        galleryContainer.appendChild(galleryCard);
    });
}

// Open gallery modal
function openGalleryModal(imageSrc, title) {
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    
    if (modal && modalImage && modalTitle) {
        modalImage.src = imageSrc;
        modalImage.onerror = function() {
            this.src = 'https://images.pexels.com/photos/3862061/pexels-photo-3862061.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop';
        };
        modalTitle.textContent = title;
        modal.style.display = 'block';
    }
}

// Initialize staff page
function initializeStaffPage() {
    // Staff are loaded in loadContent()
}

// Load staff page
function loadStaffPage() {
    const staff = getStaff();
    const staffContainer = document.getElementById('staffGrid');
    
    if (!staffContainer || !staff || staff.length === 0) return;
    
    staffContainer.innerHTML = '';
    
    staff.forEach(member => {
        const staffCard = document.createElement('div');
        staffCard.className = 'staff-card fade-in';
        
        staffCard.innerHTML = `
            <div class="staff-image">
                <img src="${member.image}" alt="${member.name}" 
                     onerror="this.src='https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'">
            </div>
            <h3>${member.name}</h3>
            <div class="staff-designation">${member.designation}</div>
            <p>${member.description}</p>
        `;
        
        staffContainer.appendChild(staffCard);
    });
}

// Initialize contact page
function initializeContactPage() {
    // Contact form handling will be in contact.js
}

// Initialize about page
function initializeAboutPage() {
    // Set default images for about page
    const ownerImage = document.getElementById('ownerImage');
    if (ownerImage && !ownerImage.src.includes('owner.jpg')) {
        ownerImage.onerror = function() {
            this.src = 'https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop';
        };
    }
    
    const companyImages = document.querySelectorAll('.intro-image img');
    companyImages.forEach(img => {
        if (!img.src.includes('company-building.jpg')) {
            img.onerror = function() {
                this.src = 'https://images.pexels.com/photos/3862061/pexels-photo-3862061.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop';
            };
        }
    });
}

// Initialize tenders page
function initializeTendersPage() {
    // Tenders functionality will be in tenders.js
}

// Setup event listeners
function setupEventListeners() {
    // Inquiry form
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', handleInquirySubmit);
    }
    
    // Gallery modal close
    const modal = document.getElementById('galleryModal');
    if (modal) {
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // Mobile menu toggle (for responsive design)
    setupMobileMenu();
}

// Handle inquiry form submission
function handleInquirySubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const inquiryData = {
        name: formData.get('name'),
        contact: formData.get('contact'),
        inquiryType: formData.get('inquiryType')
    };
    
    // Send email
    sendEmail(inquiryData, 'inquiry')
        .then(() => {
            alert('Thank you for your inquiry! We will contact you soon.');
            e.target.reset();
        })
        .catch(() => {
            alert('There was an error sending your inquiry. Please try again.');
        });
}

// Setup mobile menu
function setupMobileMenu() {
    // Add mobile menu button if needed
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && window.innerWidth <= 1024) {
        // Add mobile functionality
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    }
}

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

// Add loading states
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    }
}

function hideLoading(element) {
    if (element) {
        const loading = element.querySelector('.loading');
        if (loading) {
            loading.remove();
        }
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .gallery-card, .staff-card, .tender-card');
    animatedElements.forEach(el => observer.observe(el));
});

// Window resize handler
window.addEventListener('resize', () => {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && window.innerWidth > 1024) {
        sidebar.classList.remove('active');
    }
});

// Page visibility API for banner auto-slide
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause banner auto-slide when page is hidden
    } else {
        // Resume banner auto-slide when page is visible
    }
});

// Print styles activation
window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// Error handling for images
function handleImageError(img, defaultSrc) {
    img.onerror = function() {
        if (this.src !== defaultSrc) {
            this.src = defaultSrc;
        }
    };
}

// Setup default image error handlers
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.src.includes('banner')) {
            handleImageError(img, 'https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg?auto=compress&cs=tinysrgb&w=1360&h=550&fit=crop');
        } else if (img.src.includes('gallery')) {
            handleImageError(img, 'https://images.pexels.com/photos/3862061/pexels-photo-3862061.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop');
        } else if (img.src.includes('staff')) {
            handleImageError(img, 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop');
        }
    });
});