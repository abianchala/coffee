// ====================================
// BREW BLISS CAFE - JAVASCRIPT SCRIPT
// ====================================

// ===== SMOOTH SCROLLING FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SCROLL TO SECTION FUNCTION =====
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ===== CONTACT FORM VALIDATION & SUBMISSION =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation rules
    let isValid = true;
    const errors = [];
    
    // Name validation
    if (name.length < 2) {
        isValid = false;
        errors.push('Name must be at least 2 characters long');
    }
    
    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        isValid = false;
        errors.push('Please enter a valid email address');
    }
    
    // Message validation
    if (message.length < 10) {
        isValid = false;
        errors.push('Message must be at least 10 characters long');
    }
    
    // If validation passes
    if (isValid) {
        // Show success message
        showSuccessMessage();
        
        // Clear form
        this.reset();
        
        // Optional: Log form data (would be sent to server in real app)
        console.log('Form submitted with data:', {
            name: name,
            email: email,
            message: message,
            timestamp: new Date().toLocaleString()
        });
        
    } else {
        // Show validation errors
        showValidationErrors(errors);
    }
});

// ===== FORM VALIDATION ERROR DISPLAY =====
function showValidationErrors(errors) {
    // Create error message
    const errorMessage = errors.join('\n');
    
    // Use browser alert (you could replace with custom modal)
    alert('Please fix the following errors:\n\n' + errorMessage);
    
    // Alternative: Log to console
    console.warn('Form validation errors:', errors);
}

// ===== SUCCESS MESSAGE DISPLAY =====
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    
    // Show message
    successMessage.classList.remove('hidden');
    
    // Fade out after 5 seconds
    setTimeout(() => {
        closeSuccessMessage();
    }, 5000);
}

// ===== CLOSE SUCCESS MESSAGE =====
function closeSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.add('hidden');
}

// ===== ADD TO ORDER FEEDBACK =====
function addToOrder(itemName, itemPrice) {
    // Show temporary feedback
    const feedbackMessage = `✓ ${itemName} (${itemPrice}) added to order!`;
    
    // Create temporary toast notification
    showToastNotification(feedbackMessage);
    
    // Log order action
    console.log('Item added to order:', { name: itemName, price: itemPrice });
}

// ===== TOAST NOTIFICATION =====
function showToastNotification(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #D4A574;
        color: #2C1810;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        font-weight: 600;
        z-index: 999;
        animation: slideInUp 0.4s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.4s ease-out';
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

// ===== PAGE LOAD EFFECTS =====
window.addEventListener('load', () => {
    console.log('🎉 Brew Bliss Cafe website loaded successfully!');
    
    // Add visual feedback that page is ready
    document.body.style.opacity = '0.9';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.3s ease';
    }, 100);
});

// ===== SCROLL EFFECT FOR NAVIGATION BAR =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    }
});

// ===== FORM FIELD AUTO-CLEAR ON FOCUS =====
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.backgroundColor = 'rgba(245, 241, 232, 0.2)';
    });
    
    input.addEventListener('blur', function() {
        this.style.backgroundColor = 'rgba(245, 241, 232, 0.1)';
    });
});

// ===== MENU CARD INTERACTION =====
const menuCards = document.querySelectorAll('.menu-card');
menuCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Add subtle glow effect
        this.style.boxShadow = '0 25px 60px rgba(212, 165, 116, 0.5)';
    });
    
    card.addEventListener('mouseleave', function() {
        // Remove glow effect
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    });
});

// ===== SOCIAL MEDIA LINK TRACKER =====
const socialLinks = document.querySelectorAll('.social-icon');
socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const platform = this.getAttribute('title');
        console.log(`User clicked on ${platform} social link`);
    });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Press 'h' to scroll to home
    if (e.key === 'h' || e.key === 'H') {
        scrollToSection('home');
    }
    
    // Press 'c' to scroll to contact
    if (e.key === 'c' || e.key === 'C') {
        scrollToSection('contact');
    }
    
    // Press 'Escape' to close success message
    if (e.key === 'Escape') {
        closeSuccessMessage();
    }
});

// ===== TESTIMONIALS ANIMATION ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add staggered animation to testimonials
            entry.target.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.testimonial-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// ===== MENU CARDS ANIMATION ON SCROLL =====
const menuObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const menuObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
            menuObserver.unobserve(entry.target);
        }
    });
}, menuObserverOptions);

document.querySelectorAll('.menu-card').forEach(card => {
    card.style.opacity = '0';
    menuObserver.observe(card);
});

// ===== ABOUT SECTION SCROLL ANIMATION =====
const aboutObserverOptions = {
    threshold: 0.2
};

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            aboutObserver.unobserve(entry.target);
        }
    });
}, aboutObserverOptions);

const aboutContent = document.querySelector('.about-content');
if (aboutContent) {
    aboutContent.style.opacity = '0';
    aboutObserver.observe(aboutContent);
}

// ===== UTILITY FUNCTION: VALIDATE EMAIL =====
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// ===== UTILITY FUNCTION: GET CURRENT TIME =====
function getCurrentTime() {
    return new Date().toLocaleString();
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c🎉 Welcome to Brew Bliss Cafe!', 'font-size: 20px; color: #D4A574; font-weight: bold;');
console.log('%cEnjoy premium coffee and great moments!', 'font-size: 14px; color: #8B7355;');
console.log('%cVersion 1.0 | Built with ☕ and ❤️', 'font-size: 12px; color: #999;');
