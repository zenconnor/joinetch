document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signupForm');
    const fullNameInput = document.getElementById('fullName');
    const zipCodeInput = document.getElementById('zipCode');
    const phoneInput = document.getElementById('phone');
    const countryCode = document.getElementById('countryCode');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const loadingSpinner = document.querySelector('.loading-spinner');
    const formGroups = document.querySelectorAll('.form-group');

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

    // Form validation functions
    function validateFullName(name) {
        const trimmedName = name.trim();
        return trimmedName.length >= 2 && /^[A-Za-z\s]+$/.test(trimmedName);
    }
    
    function validateZipCode(zipCode) {
        const cleanZip = zipCode.replace(/\D/g, '');
        return cleanZip.length >= 5 && cleanZip.length <= 10;
    }
    
    function validatePhoneNumber(phone, countryCode) {
        const cleanPhone = phone.replace(/\D/g, '');
        
        // Country-specific validation rules
        const phoneRules = {
            '+1': { // US/Canada
                minLength: 10,
                maxLength: 10,
                pattern: /^\d{10}$/
            },
            '+44': { // UK
                minLength: 10,
                maxLength: 11,
                pattern: /^\d{10,11}$/
            },
            '+33': { // France
                minLength: 9,
                maxLength: 10,
                pattern: /^\d{9,10}$/
            },
            '+49': { // Germany
                minLength: 10,
                maxLength: 12,
                pattern: /^\d{10,12}$/
            },
            '+81': { // Japan
                minLength: 10,
                maxLength: 11,
                pattern: /^\d{10,11}$/
            },
            '+86': { // China
                minLength: 11,
                maxLength: 11,
                pattern: /^\d{11}$/
            },
            '+91': { // India
                minLength: 10,
                maxLength: 10,
                pattern: /^\d{10}$/
            },
            '+61': { // Australia
                minLength: 9,
                maxLength: 9,
                pattern: /^\d{9}$/
            },
            '+55': { // Brazil
                minLength: 10,
                maxLength: 11,
                pattern: /^\d{10,11}$/
            },
            '+7': { // Russia
                minLength: 10,
                maxLength: 10,
                pattern: /^\d{10}$/
            }
        };
        
        const rules = phoneRules[countryCode] || { minLength: 7, maxLength: 15, pattern: /^\d{7,15}$/ };
        
        // Check length and pattern
        const isValidLength = cleanPhone.length >= rules.minLength && cleanPhone.length <= rules.maxLength;
        const isValidPattern = rules.pattern.test(cleanPhone);
        
        return isValidLength && isValidPattern;
    }

    function showError(formGroup, message) {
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

    function clearError(formGroup) {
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
        
        const fullName = fullNameInput.value;
        const zipCode = zipCodeInput.value;
        const phone = phoneInput.value;
        const code = countryCode.value;
        
        // Clear previous errors
        formGroups.forEach(group => clearError(group));
        
        // Validate full name
        if (!fullName.trim()) {
            showError(formGroups[0], 'Please enter your full name');
            return;
        }
        
        if (!validateFullName(fullName)) {
            showError(formGroups[0], 'Please enter a valid full name (letters and spaces only)');
            return;
        }
        
        // Validate zip code
        if (!zipCode.trim()) {
            showError(formGroups[1], 'Please enter your zip code');
            return;
        }
        
        if (!validateZipCode(zipCode)) {
            showError(formGroups[1], 'Please enter a valid zip code');
            return;
        }
        
        // Validate phone number
        if (!phone.trim()) {
            showError(formGroups[2], 'Please enter your phone number');
            return;
        }
        
        if (!validatePhoneNumber(phone, code)) {
            showError(formGroups[2], 'Please enter a valid phone number');
            return;
        }
        
        // Show loading state
        setLoading(true);
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success handling
            formGroups.forEach(group => {
                group.classList.add('success');
                setTimeout(() => {
                    group.classList.remove('success');
                }, 3000);
            });
            
            // You can replace this with actual API call
            console.log('Form submitted:', {
                fullName: fullName,
                zipCode: zipCode,
                phone: code + ' ' + phone
            });
            
            // Optional: Show success message
            alert('Thank you! We\'ll be in touch soon.');
            
            // Reset form
            form.reset();
            
        } catch (error) {
            showError(formGroups[2], 'Something went wrong. Please try again.');
            console.error('Submission error:', error);
        } finally {
            setLoading(false);
        }
    });

    // Real-time validation
    fullNameInput.addEventListener('blur', function() {
        const name = this.value;
        if (name.trim() && !validateFullName(name)) {
            showError(formGroups[0], 'Please enter a valid full name (letters and spaces only)');
        } else {
            clearError(formGroups[0]);
        }
    });

    zipCodeInput.addEventListener('blur', function() {
        const zip = this.value;
        if (zip.trim() && !validateZipCode(zip)) {
            showError(formGroups[1], 'Please enter a valid zip code');
        } else {
            clearError(formGroups[1]);
        }
    });

    phoneInput.addEventListener('blur', function() {
        const phone = this.value;
        const code = countryCode.value;
        
        if (phone.trim() && !validatePhoneNumber(phone, code)) {
            showError(formGroups[2], 'Please enter a valid phone number');
        } else {
            clearError(formGroups[2]);
        }
    });

    // Clear error on input
    fullNameInput.addEventListener('input', function() {
        if (formGroups[0].classList.contains('error')) {
            clearError(formGroups[0]);
        }
    });

    zipCodeInput.addEventListener('input', function() {
        if (formGroups[1].classList.contains('error')) {
            clearError(formGroups[1]);
        }
    });

    phoneInput.addEventListener('input', function() {
        if (formGroups[2].classList.contains('error')) {
            clearError(formGroups[2]);
        }
    });
}); 