document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signupForm');
    const phoneInput = document.getElementById('phone');
    const countryCode = document.getElementById('countryCode');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const loadingSpinner = document.querySelector('.loading-spinner');
    const formGroup = document.querySelector('.form-group');

    // Phone number formatting
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        // Format based on country code
        const code = countryCode.value;
        if (code === '+1') {
            // US/Canada format: (555) 123-4567
            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        } else if (code === '+44') {
            // UK format: 07700 900000
            if (value.length <= 5) {
                value = value;
            } else {
                value = `${value.slice(0, 5)} ${value.slice(5, 11)}`;
            }
        } else {
            // Generic format: 123 456 7890
            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 6) {
                value = `${value.slice(0, 3)} ${value.slice(3)}`;
            } else {
                value = `${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6, 10)}`;
            }
        }
        
        e.target.value = value;
    });

    // Update placeholder based on country code
    countryCode.addEventListener('change', function() {
        const code = this.value;
        switch(code) {
            case '+1':
                phoneInput.placeholder = '(555) 123-4567';
                break;
            case '+44':
                phoneInput.placeholder = '07700 900000';
                break;
            case '+33':
                phoneInput.placeholder = '06 12 34 56 78';
                break;
            case '+49':
                phoneInput.placeholder = '0171 1234567';
                break;
            case '+81':
                phoneInput.placeholder = '090-1234-5678';
                break;
            case '+86':
                phoneInput.placeholder = '138 1234 5678';
                break;
            case '+91':
                phoneInput.placeholder = '98765 43210';
                break;
            case '+61':
                phoneInput.placeholder = '0412 345 678';
                break;
            case '+55':
                phoneInput.placeholder = '(11) 98765-4321';
                break;
            case '+7':
                phoneInput.placeholder = '+7 (999) 123-45-67';
                break;
            default:
                phoneInput.placeholder = 'Enter phone number';
        }
    });

    // Form validation
    function validatePhoneNumber(phone, countryCode) {
        const cleanPhone = phone.replace(/\D/g, '');
        
        // Basic validation for different countries
        const minLengths = {
            '+1': 10, // US/Canada
            '+44': 10, // UK
            '+33': 9,  // France
            '+49': 10, // Germany
            '+81': 10, // Japan
            '+86': 11, // China
            '+91': 10, // India
            '+61': 9,  // Australia
            '+55': 10, // Brazil
            '+7': 10   // Russia
        };
        
        const minLength = minLengths[countryCode] || 7;
        return cleanPhone.length >= minLength;
    }

    function showError(message) {
        formGroup.classList.add('error');
        
        // Remove existing error message
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }

    function clearError() {
        formGroup.classList.remove('error');
        const errorMessage = formGroup.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    function showSuccess() {
        formGroup.classList.add('success');
        setTimeout(() => {
            formGroup.classList.remove('success');
        }, 3000);
    }

    function setLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            loadingSpinner.style.display = 'block';
        } else {
            submitBtn.disabled = false;
            btnText.style.display = 'block';
            loadingSpinner.style.display = 'none';
        }
    }

    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const phone = phoneInput.value;
        const code = countryCode.value;
        
        // Clear previous errors
        clearError();
        
        // Validate phone number
        if (!phone.trim()) {
            showError('Please enter your phone number');
            return;
        }
        
        if (!validatePhoneNumber(phone, code)) {
            showError('Please enter a valid phone number');
            return;
        }
        
        // Show loading state
        setLoading(true);
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success handling
            showSuccess();
            
            // You can replace this with actual API call
            console.log('Phone number submitted:', code + ' ' + phone);
            
            // Optional: Show success message
            alert('Thank you! We\'ll be in touch soon.');
            
            // Reset form
            form.reset();
            
        } catch (error) {
            showError('Something went wrong. Please try again.');
            console.error('Submission error:', error);
        } finally {
            setLoading(false);
        }
    });

    // Real-time validation
    phoneInput.addEventListener('blur', function() {
        const phone = this.value;
        const code = countryCode.value;
        
        if (phone.trim() && !validatePhoneNumber(phone, code)) {
            showError('Please enter a valid phone number');
        } else {
            clearError();
        }
    });

    // Clear error on input
    phoneInput.addEventListener('input', function() {
        if (formGroup.classList.contains('error')) {
            clearError();
        }
    });
}); 