// Gallery functionality for Designz Scope Website

document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'gallery') {
        initializeGalleryModal();
    }
});

function initializeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    const closeBtn = modal?.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeGalleryModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeGalleryModal();
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (modal && modal.style.display === 'block') {
            if (e.key === 'Escape') {
                closeGalleryModal();
            }
        }
    });
}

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
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Make functions globally available
if (typeof window !== 'undefined') {
    window.openGalleryModal = openGalleryModal;
    window.closeGalleryModal = closeGalleryModal;
}