// Task 1: readName (Easy)
// Greet the user with the name from the input.
//
// - Read the value inside the click listener.
// - The message is "Hello, " and the name.
//
// Expected result:
// Type "Aisha" and click: "Hello, Aisha".

// your code
const nameInput = document.getElementById("name");
const greetBtn = document.getElementById("greet");
const message = document.getElementById("message");

greetBtn.addEventListener("click", () => {
    message.style.color = "green";
    message.style.fontSize = "24px";
    greetBtn.textContent ='Say Hello again'
    message.textContent = `Hello, ${nameInput.value}`; 
});