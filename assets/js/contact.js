// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const emergencyBtn = document.querySelector('.btn-emergency');

    // Form submission handler
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });

    // Emergency button click handler
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', function(e) {
            if (!confirm('This is for CRITICAL EMERGENCY issues only (website down, security breach, etc.). Are you sure you want to continue?')) {
                e.preventDefault();
            }
        });
    }

    // Form validation
    function validateForm() {
        let isValid = true;
        const requiredFields = contactForm.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showFieldError(field, 'This field is required');
                isValid = false;
            } else {
                clearFieldError(field);
            }
        });

        // Email validation
        const emailField = document.getElementById('email');
        if (emailField.value && !isValidEmail(emailField.value)) {
            showFieldError(emailField, 'Please enter a valid email address');
            isValid = false;
        }

        // Website URL validation
        const websiteField = document.getElementById('website');
        if (websiteField.value && !isValidUrl(websiteField.value)) {
            showFieldError(websiteField, 'Please enter a valid website URL');
            isValid = false;
        }

        return isValid;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    function showFieldError(field, message) {
        clearFieldError(field);
        field.style.borderColor = 'var(--error-color)';
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.style.color = 'var(--error-color)';
        errorElement.style.fontSize = '0.85rem';
        errorElement.style.marginTop = '0.25rem';
        errorElement.textContent = message;
        
        field.parentNode.appendChild(errorElement);
    }

    function clearFieldError(field) {
        field.style.borderColor = '';
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    // Form submission
    function submitForm() {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.classList.add('btn-loading');

        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            website: document.getElementById('website').value,
            serviceType: document.getElementById('service-type').value,
            urgency: document.getElementById('urgency').value,
            budget: document.getElementById('budget').value,
            description: document.getElementById('description').value,
            timestamp: new Date().toISOString()
        };

        // Simulate form submission (replace with actual backend integration)
        setTimeout(() => {
            // Here you would typically send the data to your backend
            // For now, we'll show a success message and offer WhatsApp/Email options
            
            showSuccessMessage(formData);
            
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('btn-loading');
        }, 2000);
    }

    function showSuccessMessage(formData) {
        // Create success message
        const successHTML = `
            <div class="success-message" style="
                background: var(--success-color);
                color: white;
                padding: 2rem;
                border-radius: 8px;
                text-align: center;
                margin-top: 2rem;
            ">
                <h3 style="margin-bottom: 1rem;">✅ Request Sent Successfully!</h3>
                <p style="margin-bottom: 1.5rem;">We'll get back to you within 1-4 hours with a custom quote.</p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="${generateWhatsAppMessage(formData)}" 
                       class="btn" 
                       style="background: white; color: var(--success-color); text-decoration: none;">
                        💬 Chat on WhatsApp
                    </a>
                    <a href="${generateEmailLink(formData)}" 
                       class="btn btn-secondary" 
                       style="text-decoration: none;">
                        📧 Send Email
                    </a>
                </div>
                <p style="margin-top: 1rem; font-size: 0.9rem; opacity: 0.9;">
                    Prefer direct contact? Use the buttons above for faster response.
                </p>
            </div>
        `;

        // Replace form with success message
        contactForm.style.display = 'none';
        document.querySelector('.contact-form-container').insertAdjacentHTML('beforeend', successHTML);
    }

    function generateWhatsAppMessage(formData) {
        const message = `Hello 516 Hackers Team!%0A%0A
I submitted a service request through your website:%0A%0A
*Name:* ${formData.name}%0A
*Service Needed:* ${formData.serviceType}%0A
*Urgency:* ${formData.urgency}%0A
*Budget:* ${formData.budget}%0A%0A
*Issue Description:*%0A${formData.description}%0A%0A
Please provide me with a custom quote.`;

        return `https://wa.me/923127592672?text=${message}`;
    }

    function generateEmailLink(formData) {
        const subject = `Service Quote Request - ${formData.serviceType}`;
        const body = `Hello 516 Hackers Team,

I submitted a service request through your website:

Name: ${formData.name}
Email: ${formData.email}
Website: ${formData.website || 'Not provided'}
Service Needed: ${formData.serviceType}
Urgency: ${formData.urgency}
Budget: ${formData.budget}

Issue Description:
${formData.description}

Please provide me with a custom quote.

Best regards,
${formData.name}`;

        return `mailto:jmuzamil007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    // Auto-resize textarea
    const textarea = document.getElementById('description');
    if (textarea) {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }

    // Add smooth scrolling for anchor links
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
});
