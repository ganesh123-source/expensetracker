const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorageTransactions !== null ? localStorageTransactions : [];

function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert('Please enter transaction name and amount');
    return;
  }

  const transaction = {
    id: Math.floor(Math.random() * 1000000),
    text: text.value,
    amount: +amount.value
  };

  transactions.push(transaction);
  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage();

  text.value = '';
  amount.value = '';
}

function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? '-' : '+';
  const item = document.createElement('li');
  item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

  item.innerHTML = `
    <span><i class="fa-solid ${transaction.amount < 0 ? 'fa-arrow-down' : 'fa-arrow-up'}"></i> ${transaction.text}</span>
    <span>${sign}₹${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})"><i class="fa-solid fa-xmark"></i></button>
  `;

  list.appendChild(item);
  item.classList.add('show');
}

function updateValues() {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0).toFixed(2);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1).toFixed(2);

  balance.innerText = `₹${total}`;
  money_plus.innerText = `+₹${income}`;
  money_minus.innerText = `-₹${expense}`;
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  init();
}

function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function init() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();
form.addEventListener('submit', addTransaction);

const themeBtn = document.getElementById('theme-btn');
const logoIcon = document.querySelector('.logo-container i');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';

  // Add spin animation to logo
  logoIcon.classList.add('spin');
  setTimeout(() => logoIcon.classList.remove('spin'), 500);
});


// const themeBtn = document.getElementById('theme-btn');

// // Check saved mode
// if (localStorage.getItem('darkMode') === 'true') {
//   document.body.classList.add('dark');
//   themeBtn.textContent = '☀️';
// }

// // Toggle function
// themeBtn.addEventListener('click', () => {
//   document.body.classList.toggle('dark');
//   const darkModeActive = document.body.classList.contains('dark');
//   themeBtn.textContent = darkModeActive ? '☀️' : '🌙';
//   localStorage.setItem('darkMode', darkModeActive);
// });



// //  DARK MODE TOGGLE 
// const themeBtn = document.getElementById('theme-btn');

// // Load saved theme from localStorage
// if (localStorage.getItem('darkMode') === 'enabled') {
//   document.body.classList.add('dark');
//   themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
// }

// themeBtn.addEventListener('click', () => {
//   document.body.classList.toggle('dark');
//   const darkModeEnabled = document.body.classList.contains('dark');

//   if (darkModeEnabled) {
//     themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
//     localStorage.setItem('darkMode', 'enabled');
//   } else {
//     themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
//     localStorage.setItem('darkMode', 'disabled');
//   }
// });
