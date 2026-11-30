// Task 10: selectCheckbox (Medium)
// Validate a select and a checkbox.
//
// - No city chosen: "Choose a city" in #city-error.
// - Box not ticked: "Accept the terms" in #terms-error.
// - Both correct: show "Registered in " and the city value in #success.
//
// Expected result:
// Submit untouched: two errors.
// Choose Sohar, tick the box: "Registered in Sohar".

// your code
const form = document.getElementById('form');
const citySelect = document.getElementById('city');
const termsCheckbox = document.getElementById('terms');
const cityError = document.getElementById('city-error');
const termsError = document.getElementById('terms-error');
const successMessage = document.getElementById('success');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    cityError.textContent = '';
    termsError.textContent = '';
    successMessage.textContent = '';

    const city = citySelect.value;
    let isValid = true;

    if (city === '') {
        cityError.textContent = 'Choose a city';
        isValid = false;
    }

    if (!termsCheckbox.checked) {
        termsError.textContent = 'Accept the terms';
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = `Registered in ${city}`;
    }
});