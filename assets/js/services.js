// Services Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Service card animations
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

    // Observe service cards
    document.querySelectorAll('.service-card.detailed').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe additional cards
    document.querySelectorAll('.additional-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Service filtering (if implemented later)
    const serviceFilter = document.getElementById('service-filter');
    if (serviceFilter) {
        serviceFilter.addEventListener('change', function() {
            const selectedService = this.value;
            filterServices(selectedService);
        });
    }

    // Emergency button confirmation
    const emergencyBtn = document.querySelector('.btn-emergency');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', function(e) {
            if (!confirm('🚨 EMERGENCY SUPPORT\n\nThis is for CRITICAL issues only:\n• Website completely down\n• Security breach\n• Data loss/corruption\n• Payment system failure\n\nAre you experiencing a critical emergency?')) {
                e.preventDefault();
            }
        });
    }

    // Service click tracking
    document.querySelectorAll('.service-cta .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            trackServiceClick(serviceName);
        });
    });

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

    // Technology stack animation
    animateTechStack();
});

function filterServices(category) {
    // This function can be expanded to filter services by category
    console.log('Filtering services by:', category);
    // Implementation for service filtering can be added here
}

function trackServiceClick(serviceName) {
    // Track service interest for analytics
    console.log('Service interest:', serviceName);
    // Can be integrated with Google Analytics or other tracking
}

function animateTechStack() {
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, index * 100);
    });
}

// Service category highlighting
function highlightServiceCategory(category) {
    const services = document.querySelectorAll('.service-card.detailed');
    services.forEach(service => {
        if (category === 'all' || service.dataset.category === category) {
            service.style.opacity = '1';
            service.style.display = 'block';
        } else {
            service.style.opacity = '0.5';
            service.style.display = 'block';
        }
    });
}

// Price calculator (simplified)
function estimateServiceCost(serviceType, complexity) {
    const basePrices = {
        'bug-fixing': 50,
        'performance': 100,
        'security': 150,
        'maintenance': 75
    };

    const complexityMultipliers = {
        'simple': 1,
        'medium': 1.5,
        'complex': 2.5,
        'emergency': 3
    };

    const basePrice = basePrices[serviceType] || 50;
    const multiplier = complexityMultipliers[complexity] || 1;
    
    return basePrice * multiplier;
}

// Export functions for potential use in other files
window.ServiceUtils = {
    estimateServiceCost,
    highlightServiceCategory,
    trackServiceClick
};
