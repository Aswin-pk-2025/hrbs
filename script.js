document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav');
    
    mobileToggle.addEventListener('click', function() {
        mobileToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
    
    // Header scroll effect
    const header = document.getElementById('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navigationLinks = document.querySelectorAll('.nav-link');
    
    function changeActiveLink() {
        let index = sections.length;
        
        while(--index && window.scrollY + 150 < sections[index].offsetTop) {}
        
        navigationLinks.forEach((link) => link.classList.remove('active'));
        if (navigationLinks[index]) {
            navigationLinks[index].classList.add('active');
        }
    }
    
    changeActiveLink();
    window.addEventListener('scroll', changeActiveLink);
    
    // Course card hover enhancement
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Service block animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe service blocks and course cards
    document.querySelectorAll('.service-block').forEach(block => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(30px)';
        block.style.transition = 'all 0.6s ease';
        observer.observe(block);
    });
    
    document.querySelectorAll('.course-card').forEach(card => {
        observer.observe(card);
    });
    
    // Form validation for future forms
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Utility function for future form handling
    function handleFormSubmit(formElement, callback) {
        formElement.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(formElement);
            const data = Object.fromEntries(formData);
            
            if (callback) {
                callback(data);
            }
        });
    }
    
    // Console log for course card clicks (for debugging)
    courseCards.forEach((card, index) => {
        card.addEventListener('click', function(e) {
            const courseNumber = this.getAttribute('data-course');
            console.log(`Course card ${courseNumber} clicked - href: ${this.href}`);
            
            // If href is "#", prevent default and show message
            if (this.href.endsWith('#')) {
                e.preventDefault();
                alert(`Course ${courseNumber} - Link can be configured in the HTML file`);
            }
        });
    });
});

// Utility functions for future enhancements
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#18a16e' : type === 'error' ? '#e74c3c' : '#4385f5'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
        max-width: 300px;
        word-wrap: break-word;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Loading animation utility
function showLoading(element) {
    const originalText = element.textContent;
    element.textContent = 'Loading...';
    element.style.opacity = '0.7';
    element.style.pointerEvents = 'none';
    
    return function hideLoading() {
        element.textContent = originalText;
        element.style.opacity = '1';
        element.style.pointerEvents = 'auto';
    };
}