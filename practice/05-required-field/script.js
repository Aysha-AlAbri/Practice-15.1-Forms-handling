// Task 5: requiredField (Easy)
// Show an error or a success message.
//
// - Empty name: show "Name is required" in #error.
// - Filled name: show "Saved" in #success.
// - Only one of the two messages has text at a time.
//
// Expected result:
// Submit empty: red "Name is required".
// Type a name and submit: green "Saved", no error.

// your code
const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const errorMessage = document.getElementById('error');
const successMessage = document.getElementById('success');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();

    if (name === '') {
        errorMessage.textContent = 'Name is required';
        successMessage.textContent = '';
    } else {
        successMessage.textContent = 'Saved';
        errorMessage.textContent = '';
    }
});

