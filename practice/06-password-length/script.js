// Task 6: passwordLength (Medium)
// Check that the password is long enough.
//
// - Empty: "Password is required".
// - Shorter than 8 characters: "Use at least 8 characters".
// - Wrong password: add the class "invalid" to the input. Correct: remove it.
// - Correct: show "Password accepted" in #success.
//
// Expected result:
// "cat": red message and red input border.
// "sunflower1": only "Password accepted".

// your code
const form = document.getElementById('form');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error');
const successMessage = document.getElementById('success');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    errorMessage.textContent = '';
    successMessage.textContent = '';
    const password = passwordInput.value;

    if (password.length === 0) {
        errorMessage.textContent = 'Password is required';
        passwordInput.classList.add('invalid');
    } else if (password.length < 8) {
        errorMessage.textContent = 'Use at least 8 characters';
        passwordInput.classList.add('invalid');
    } else {
        passwordInput.classList.remove('invalid');
        successMessage.textContent = 'Password accepted';
    }
});
