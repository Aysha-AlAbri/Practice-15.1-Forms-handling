// Task 3: addNumbers (Easy)
// Show the sum of two inputs.
//
// - Convert both values with Number().
//
// Expected result:
// 5 and 10, then click: "Total: 15".

// your code
const firstNum = document.getElementById('first');
const secondNum = document.getElementById('second');
const addBtn = document.getElementById('add');
const totalCount = document.getElementById('total');

addBtn.addEventListener("click", () => {
    const n1 = Number(firstNum.value);
    const n2 = Number(secondNum.value);
    const sum = n1 + n2;
    totalCount.textContent = `Total: ${sum}`;
});
