// Contact functionality for Designz Scope Website

document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'contact') {
        initializeContactPage();
    }
});

function initializeContactPage() {
    setupContactForm();
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
        name: formData.get('name'),
        contact: formData.get('contact'),
        email: formData.get('email'),
        description: formData.get('description')
    };
    
    // Validate form data
    if (!validateContactForm(contactData)) {
        return;
    }
    
    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Send email
    sendEmail(contactData, 'contact')
        .then(() => {
            showContactNotification('Thank you for your message! We will get back to you soon.', 'success');
            e.target.reset();
        })
        .catch(() => {
            showContactNotification('There was an error sending your message. Please try again.', 'error');
        })
        .finally(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        });
}

function validateContactForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name (at least 2 characters).');
    }
    
    if (!data.contact || !validatePhone(data.contact)) {
        errors.push('Please enter a valid contact number.');
    }
    
    if (!data.email || !validateEmail(data.email)) {
        errors.push('Please enter a valid email address.');
    }
    
    if (!data.description || data.description.trim().length < 10) {
        errors.push('Please enter a message (at least 10 characters).');
    }
    
    if (errors.length > 0) {
        showContactNotification(errors.join('\n'), 'error');
        return false;
    }
    
    return true;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showContactNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.contact-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `contact-notification notification-${type}`;
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <div class="notification-content">
            <div class="notification-message">${message.replace(/\n/g, '<br>')}</div>
        </div>
        <button class="notification-close" onclick="this.parentNode.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-left: 4px solid ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        padding: 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        display: flex;
        align-items: flex-start;
        gap: 15px;
        font-weight: 500;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Icon styles
    const iconEl = notification.querySelector('i:first-child');
    iconEl.style.cssText = `
        color: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        font-size: 1.5rem;
        margin-top: 2px;
    `;
    
    // Close button styles
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #999;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        transition: color 0.3s ease;
    `;
    
    // Add hover effect to close button
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.color = '#666';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.color = '#999';
    });
    
    // Add animation keyframes if not already added
    if (!document.querySelector('#contact-notification-styles')) {
        const style = document.createElement('style');
        style.id = 'contact-notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds for success, 7 seconds for error
    const timeout = type === 'error' ? 7000 : 5000;
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, timeout);
}

// Form field enhancements
function addFormFieldEnhancements() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        // Add focus/blur effects
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('field-focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentNode.classList.remove('field-focused');
            if (this.value.trim() !== '') {
                this.parentNode.classList.add('field-filled');
            } else {
                this.parentNode.classList.remove('field-filled');
            }
        });
        
        // Add real-time validation
        if (input.type === 'email') {
            input.addEventListener('input', function() {
                if (this.value && !validateEmail(this.value)) {
                    this.classList.add('field-error');
                } else {
                    this.classList.remove('field-error');
                }
            });
        }
        
        if (input.type === 'tel') {
            input.addEventListener('input', function() {
                if (this.value && !validatePhone(this.value)) {
                    this.classList.add('field-error');
                } else {
                    this.classList.remove('field-error');
                }
            });
        }
    });
}

// Initialize form enhancements
document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'contact') {
        addFormFieldEnhancements();
    }
});

// Character counter for textarea
function addCharacterCounter() {
    const textarea = document.querySelector('#contactForm textarea[name="description"]');
    if (!textarea) return;
    
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    counter.style.cssText = `
        text-align: right;
        font-size: 0.9rem;
        color: #666;
        margin-top: 5px;
    `;
    
    const updateCounter = () => {
        const currentLength = textarea.value.length;
        const maxLength = 1000; // Set a reasonable max length
        counter.textContent = `${currentLength}/${maxLength} characters`;
        
        if (currentLength > maxLength * 0.9) {
            counter.style.color = '#e74c3c';
        } else if (currentLength > maxLength * 0.7) {
            counter.style.color = '#f39c12';
        } else {
            counter.style.color = '#666';
        }
    };
    
    textarea.addEventListener('input', updateCounter);
    textarea.parentNode.appendChild(counter);
    updateCounter(); // Initial count
}

// Auto-resize textarea
function addTextareaAutoResize() {
    const textarea = document.querySelector('#contactForm textarea[name="description"]');
    if (!textarea) return;
    
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 200) + 'px';
    });
}

// Initialize enhancements
document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'contact') {
        setTimeout(() => {
            addCharacterCounter();
            addTextareaAutoResize();
        }, 100);
    }
});

// Export functions for use elsewhere
if (typeof window !== 'undefined') {
    window.contactFunctions = {
        validateEmail,
        validatePhone,
        showContactNotification
    };
}

// This function is a placeholder and needs to be implemented
function getCurrentPage() {
    // In a real application, you would determine the current page dynamically.
    // For this example, we'll assume the page is 'contact' if the form exists.
    return document.getElementById('contactForm') ? 'contact' : '';
}

// This function is a placeholder and needs to be implemented
async function sendEmail(data, type) {
    // In a real application, this would make a fetch request to your backend.
    // For this example, we'll simulate a successful or failed email send.
    console.log('Simulating sending email:', data, 'Type:', type);
    
    // Simulate a delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate success or failure based on some condition or randomly
    // For now, let's always simulate success to test the notification
    // In a real scenario, you'd check the response from your backend.
    const success = Math.random() > 0.1; // 90% success rate

    if (success) {
        // Redirect to a success page or update URL with status=success
        // window.location.href = '/contact?status=success'; 
        return Promise.resolve();
    } else {
        // Redirect to a failure page or update URL with status=error
        // window.location.href = '/contact?status=error';
        return Promise.reject();
    }
}