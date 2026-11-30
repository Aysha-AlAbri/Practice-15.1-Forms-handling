// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const textInput = document.getElementById('text');
const nameError = document.getElementById('name-error');
const messageError = document.getElementById('message-error');
const successMessage = document.getElementById('success');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    nameError.textContent = '';
    messageError.textContent = '';
    successMessage.textContent = '';

    const name = nameInput.value.trim();
    const message = textInput.value.trim();
    let isValid = true;

    if (name === '') {
        nameError.textContent = 'Name is required';
        isValid = false;
    }

    if (message.length < 10) {
        messageError.textContent = 'Message is too short';
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = 'Message sent';
        form.reset();
    }
});
