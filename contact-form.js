// Contact Form Handler
(function() {
    'use strict';

    // Get form elements
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = contactForm?.querySelector('.btn-submit');

    if (!contactForm) return;

    // Form validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validateForm(formData) {
        const errors = [];

        if (!formData.get('name')?.trim()) {
            errors.push('Name is required');
        }

        if (!formData.get('email')?.trim()) {
            errors.push('Email is required');
        } else if (!validateEmail(formData.get('email'))) {
            errors.push('Please enter a valid email address');
        }

        if (!formData.get('subject')?.trim()) {
            errors.push('Subject is required');
        }

        if (!formData.get('message')?.trim()) {
            errors.push('Message is required');
        }

        return errors;
    }

    // Show error message
    function showError(message) {
        // Create error element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.style.cssText = `
            padding: 1rem;
            margin-bottom: 1rem;
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 0.5rem;
            color: #ef4444;
            font-size: 0.975rem;
        `;
        errorDiv.innerHTML = `<i class='bx bx-error-circle'></i> ${message}`;

        // Insert at the top of the form
        contactForm.insertBefore(errorDiv, contactForm.firstChild);

        // Remove after 5 seconds
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }

    // Handle form submission
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);

        // Validate form
        const errors = validateForm(formData);
        if (errors.length > 0) {
            showError(errors[0]);
            return;
        }

        // Add loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // In a real implementation, you would send the data to your backend:
            // const response = await fetch('/api/contact', {
            //     method: 'POST',
            //     body: formData
            // });
            // if (!response.ok) throw new Error('Failed to send message');

            // Show success message
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';

            // Log to console (for demonstration)
            console.log('Form submitted successfully:', {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            });

            // Reset form after a delay
            setTimeout(() => {
                contactForm.reset();
            }, 3000);

        } catch (error) {
            console.error('Form submission error:', error);
            showError('Failed to send message. Please try again.');
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });

    // Real-time validation on blur
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = 'rgba(239, 68, 68, 0.5)';
            } else if (this.type === 'email' && this.value && !validateEmail(this.value)) {
                this.style.borderColor = 'rgba(239, 68, 68, 0.5)';
            } else {
                this.style.borderColor = '';
            }
        });

        input.addEventListener('focus', function() {
            this.style.borderColor = '';
        });
    });

    // Character counter for textarea (optional enhancement)
    const messageTextarea = contactForm.querySelector('#message');
    if (messageTextarea) {
        const maxLength = 1000;
        
        // Create counter element
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.cssText = `
            text-align: right;
            font-size: 0.875rem;
            color: var(--text-muted);
            margin-top: 0.25rem;
        `;
        messageTextarea.parentElement.appendChild(counter);

        // Update counter
        function updateCounter() {
            const remaining = maxLength - messageTextarea.value.length;
            counter.textContent = `${remaining} characters remaining`;
            
            if (remaining < 0) {
                counter.style.color = '#ef4444';
            } else if (remaining < 100) {
                counter.style.color = '#f59e0b';
            } else {
                counter.style.color = 'var(--text-muted)';
            }
        }

        messageTextarea.addEventListener('input', updateCounter);
        updateCounter();
    }

    console.log('Contact form handler initialized');
})();
