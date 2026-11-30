// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

// your code
const nameInput = document.getElementById("name");
const greetButton = document.getElementById("greet");
const message = document.getElementById("message");

greetButton.addEventListener("click", () => {
    const cleanName = nameInput.value.trim();
    if (cleanName === "") {
        message.textContent = "Please type your name";
        message.className = "error";
    } else {
        message.textContent = "Hello, " + cleanName;
        message.className = "success";

    }
});
