// Task 9: ageRange (Medium)
// Only ages from 16 to 60 can join.
//
// - Empty: "Age is required".
// - Convert the value with Number().
// - Below 16 or above 60: "Age must be between 16 and 60".
// - Correct: show "Welcome" in #success.
//
// Expected result:
// 15: error. 16: "Welcome". 61: error.

// your code
const form = document.getElementById('form');
const ageInput = document.getElementById('age');
const errorMessage = document.getElementById('error');
const successMessage = document.getElementById('success');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    errorMessage.textContent = '';
    successMessage.textContent = '';

    const rawValue = ageInput.value.trim();

    if (rawValue === '') {
        errorMessage.textContent = 'Age is required';
    } else {
        const age = Number(rawValue);

        if (age < 16 || age > 60) {
            errorMessage.textContent = 'Age must be between 16 and 60';
        } else {
            successMessage.textContent = 'Welcome';
        }
    }
});