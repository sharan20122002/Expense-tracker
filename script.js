const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction(e) {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    addTransactionDOM(transaction);

    text.value = "";
    amount.value = "";
}

function addTransactionDOM(transaction) {
    const sign = transaction.amount > 0 ? "+" : "-";

    const li = document.createElement("li");
    li.classList.add(transaction.amount > 0 ? "plus" : "minus");

    li.innerHTML = `
        ${transaction.text} 
        <span>${sign}₹${Math.abs(transaction.amount)}</span>
        <button onclick="removeTransaction(${transaction.id})">X</button>
    `;

    list.appendChild(li);
    updateValues();
}

function updateValues() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0);
    const incomeTotal = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0);
    const expenseTotal = amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0);

    balance.innerText = `₹${total}`;
    income.innerText = `+₹${incomeTotal}`;
    expense.innerText = `₹${expenseTotal}`;
}

function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    init();
}

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function init() {
    list.innerHTML = "";
    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();
form.addEventListener("submit", addTransaction);