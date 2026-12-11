// Mobile menu: full-screen panel that slides in from the right and back out
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuClose = document.getElementById('mobile-menu-close');

function setMobileMenu(open) {
    mobileMenu.classList.toggle('open', open);
    mobileMenu.inert = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('menu-open', open);
    (open ? mobileMenuClose : mobileMenuBtn).focus({ preventScroll: true });
}

mobileMenuBtn.addEventListener('click', () => setMobileMenu(true));
mobileMenuClose.addEventListener('click', () => setMobileMenu(false));

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMobileMenu(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMobileMenu(false);
});

// Close it if the screen becomes wide enough for the desktop navigation
window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches && mobileMenu.classList.contains('open')) setMobileMenu(false);
});

// Smooth scrolling for navigation links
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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Linear shadow transitions between sections
let currentSection = 'home';
let isTransitioning = false;

function handleSectionTransitions() {
    const sections = document.querySelectorAll('section[data-section]');
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('data-section');
        const overlay = document.getElementById(`${sectionId}-overlay`);
        
        if (!overlay) return;
        
        // Calculate how much of the section is in view
        const sectionInView = scrollPosition + windowHeight;
        const sectionProgress = (scrollPosition - sectionTop) / (sectionBottom - sectionTop);
        
        // Remove all overlay classes
        overlay.classList.remove('fade-out', 'fade-in');
        
        if (scrollPosition > sectionTop - windowHeight/2 && scrollPosition < sectionBottom - windowHeight/2) {
            // Section is in center of viewport - fully visible
            overlay.style.opacity = '0';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        } else if (scrollPosition < sectionTop) {
            // Section is below viewport - fading out
            const fadeProgress = Math.max(0, 1 - (sectionTop - scrollPosition) / windowHeight);
            overlay.classList.add('fade-out');
            overlay.style.opacity = fadeProgress;
            section.style.opacity = 1 - fadeProgress * 0.5;
            section.style.transform = `translateY(${fadeProgress * 30}px)`;
        } else {
            // Section is above viewport - fading out
            const fadeProgress = Math.max(0, (scrollPosition - sectionBottom) / windowHeight);
            overlay.classList.add('fade-in');
            overlay.style.opacity = fadeProgress;
            section.style.opacity = 1 - fadeProgress * 0.5;
            section.style.transform = `translateY(-${fadeProgress * 30}px)`;
        }
    });
}

// Add active state to navigation based on scroll position
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// Enhanced scroll handler for smooth transitions
let scrollTimeout;
window.addEventListener('scroll', () => {
    handleSectionTransitions();
    updateActiveNav();
    
    // Debounce scroll events for better performance
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        handleSectionTransitions();
    }, 16); // ~60fps
});

// Initialize transitions on load
window.addEventListener('load', () => {
    handleSectionTransitions();
});

// Handle smooth scrolling with transitions
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            // Calculate target position with offset
            const targetPosition = targetSection.offsetTop - 100;
            
            // Smooth scroll to target
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Validate form
        const validation = validateContactForm(data);
        if (!validation.isValid) {
            showMessage(validation.errors.join(', '), 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        try {
            // Send email via backend
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                showMessage(result.error || 'Failed to send message. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            showMessage('Failed to send message. Please try again later.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

function validateContactForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter your name');
    }
    
    if (!data.email || !data.email.includes('@') || !data.email.includes('.')) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject || data.subject.trim().length < 3) {
        errors.push('Please enter a subject');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
}

function showMessage(message, type) {
    if (!formMessage) return;
    
    formMessage.textContent = message;
    formMessage.classList.remove('hidden', 'bg-green-900', 'bg-red-900', 'text-green-100', 'text-red-100');
    
    if (type === 'success') {
        formMessage.classList.add('bg-green-900', 'text-green-100');
    } else {
        formMessage.classList.add('bg-red-900', 'text-red-100');
    }
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.classList.add('hidden');
    }, 5000);
}

// Add hover effect to cards
document.querySelectorAll('.card-hover').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add smooth reveal animation for skill cards
const skillCards = document.querySelectorAll('#skills .card-hover');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

skillCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    skillObserver.observe(card);
});

// Initialize animations on load
window.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations
    setTimeout(() => {
        document.querySelector('#home .fade-in')?.classList.add('visible');
    }, 300);
});

// Note: Parallax effect removed to avoid conflicts with linear shadow transitions
