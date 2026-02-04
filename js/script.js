// ===================================
// DOM Content Loaded - Initialize App
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme on page load
    initTheme();
    
    // Initialize all event listeners
    initEventListeners();
});

// ===================================
// Theme Management
// ===================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update toggle icon
    const toggleIcon = document.querySelector('.toggle-icon');
    if (toggleIcon) {
        toggleIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// ===================================
// Event Listeners Initialization
// ===================================
function initEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Product card - Add to Cart
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', handleAddToCart);
    }
    
    // Form inputs - Blur validation
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    
    if (fullNameInput) {
        fullNameInput.addEventListener('blur', () => validateFullName());
        fullNameInput.addEventListener('input', () => {
            if (fullNameInput.classList.contains('error')) {
                validateFullName();
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', () => validateEmail());
        emailInput.addEventListener('input', () => {
            if (emailInput.classList.contains('error')) {
                validateEmail();
            }
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('blur', () => validatePassword());
        passwordInput.addEventListener('input', () => {
            if (passwordInput.classList.contains('error')) {
                validatePassword();
            }
            // Also revalidate confirm password if it has a value
            if (confirmPasswordInput && confirmPasswordInput.value) {
                validateConfirmPassword();
            }
        });
    }
    
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('blur', () => validateConfirmPassword());
        confirmPasswordInput.addEventListener('input', () => {
            if (confirmPasswordInput.classList.contains('error')) {
                validateConfirmPassword();
            }
        });
    }
    
    // Password toggle buttons
    const passwordToggle = document.getElementById('password-toggle');
    const confirmPasswordToggle = document.getElementById('confirm-password-toggle');
    
    if (passwordToggle) {
        passwordToggle.addEventListener('click', () => togglePasswordVisibility('password'));
    }
    
    if (confirmPasswordToggle) {
        confirmPasswordToggle.addEventListener('click', () => togglePasswordVisibility('confirm-password'));
    }
    
    // Form submission
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleFormSubmit);
    }
}

// ===================================
// Product Card - Add to Cart
// ===================================
function handleAddToCart() {
    const successMessage = document.getElementById('cart-success-message');
    
    if (successMessage) {
        // Show success message
        successMessage.style.display = 'block';
        
        // Hide after 3 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    }
}

// ===================================
// Form Validation Functions
// ===================================
function validateFullName() {
    const input = document.getElementById('full-name');
    const value = input.value.trim();
    
    if (value === '') {
        showError('full-name', 'Full name is required');
        return false;
    } else {
        clearError('full-name');
        return true;
    }
}

function validateEmail() {
    const input = document.getElementById('email');
    const value = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (value === '') {
        showError('email', 'Email address is required');
        return false;
    } else if (!emailRegex.test(value)) {
        showError('email', 'Please enter a valid email address');
        return false;
    } else {
        clearError('email');
        return true;
    }
}

function validatePassword() {
    const input = document.getElementById('password');
    const value = input.value;
    
    if (value === '') {
        showError('password', 'Password is required');
        return false;
    } else if (value.length < 8) {
        showError('password', 'Password must be at least 8 characters long');
        return false;
    } else {
        clearError('password');
        return true;
    }
}

function validateConfirmPassword() {
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm-password');
    const passwordValue = passwordInput.value;
    const confirmValue = confirmInput.value;
    
    if (confirmValue === '') {
        showError('confirm-password', 'Please confirm your password');
        return false;
    } else if (confirmValue !== passwordValue) {
        showError('confirm-password', 'Passwords do not match');
        return false;
    } else {
        clearError('confirm-password');
        return true;
    }
}

// ===================================
// Error Display Functions
// ===================================
function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (input) {
        input.classList.add('error');
        input.classList.remove('success');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (input) {
        input.classList.remove('error');
        input.classList.add('success');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

// ===================================
// Password Visibility Toggle
// ===================================
function togglePasswordVisibility(fieldId) {
    const input = document.getElementById(fieldId);
    const toggleBtn = document.getElementById(`${fieldId}-toggle`);
    
    if (input && toggleBtn) {
        if (input.type === 'password') {
            input.type = 'text';
            toggleBtn.textContent = '🙈';
        } else {
            input.type = 'password';
            toggleBtn.textContent = '👁️';
        }
    }
}

// ===================================
// Form Submission Handler
// ===================================
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Validate all fields
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    // Check if all validations passed
    const isFormValid = isFullNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid;
    
    if (isFormValid) {
        // Show success message
        const successMessage = document.getElementById('form-success-message');
        if (successMessage) {
            successMessage.style.display = 'block';
        }
        
        // Clear all form fields
        const form = document.getElementById('registration-form');
        if (form) {
            form.reset();
        }
        
        // Clear all success states
        const inputs = ['full-name', 'email', 'password', 'confirm-password'];
        inputs.forEach(fieldId => {
            const input = document.getElementById(fieldId);
            if (input) {
                input.classList.remove('success', 'error');
            }
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            if (successMessage) {
                successMessage.style.display = 'none';
            }
        }, 5000);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.form-input.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
}
