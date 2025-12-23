document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    const inputs = signupForm.querySelectorAll('input');
    const submitBtn = document.getElementById('submit-btn');

    // Password visibility toggle
    togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.textContent = type === 'password' ? '표시' : '숨기기';
    });

    // Form validation and button state
    const validateForm = () => {
        let allFilled = true;
        inputs.forEach(input => {
            if (input.value.trim() === '') {
                allFilled = false;
            }
        });

        // Simple validation rule: all fields must be filled and password >= 6 chars
        if (allFilled && passwordInput.value.length >= 6) {
            submitBtn.disabled = false;
        } else {
            submitBtn.disabled = true;
        }
    };

    inputs.forEach(input => {
        input.addEventListener('input', validateForm);
    });

    // Form submission
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!submitBtn.disabled) {
            alert('가입 요청이 전송되었습니다! (데모)');
        }
    });

    // Pre-fill interaction animation for inputs
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            if (input.value === '') {
                input.parentElement.classList.remove('focused');
            }
        });
    });
});
