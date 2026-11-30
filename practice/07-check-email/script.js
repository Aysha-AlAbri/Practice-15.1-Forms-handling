// Task 7: checkEmail (Medium)
// Validate an email address.
//
// - Empty: "Email is required".
// - No "@" or no ".": "Enter a valid email".
// - Correct: show "Subscribed" in #success and empty the form with reset().
//
// Expected result:
// "sara": "Enter a valid email".
// "sara@mail.com": "Subscribed" and an empty input.

// your code
const form = document.getElementById('form');
const emailInput = document.getElementById('email');
const errorMessage = document.getElementById('error');
const successMessage = document.getElementById('success');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    errorMessage.textContent = '';
    successMessage.textContent = '';

    const email = emailInput.value.trim();

    if (email === '') {
        errorMessage.textContent = 'Email is required';
    } else if (!email.includes('@') || !email.includes('.')) {
        errorMessage.textContent = 'Enter a valid email';
    } else {
        successMessage.textContent = 'Subscribed';
        form.reset();
    }
});