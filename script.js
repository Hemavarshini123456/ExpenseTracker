const addExpenseTab = document.getElementById("addExpenseTab");
const viewHistoryTab = document.getElementById("viewHistoryTab");
const addExpenseSection = document.getElementById("addExpenseSection");
const viewHistorySection = document.getElementById("viewHistorySection");
const logoutBtn = document.getElementById("logoutBtn");
const thankMsg = document.getElementById("thankMsg");

const expenseTableBody = document.querySelector("#expenseTable tbody");
const historyTableBody = document.querySelector("#historyTable tbody");
const totalDisplay = document.getElementById("totalDisplay");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Show current expenses
function renderExpenses() {
  expenseTableBody.innerHTML = "";
  let total = 0;
  expenses.forEach((exp, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${exp.name}</td>
      <td>₹${exp.amount}</td>
      <td><button class="deleteBtn" data-index="${index}">❌</button></td>
    `;
    expenseTableBody.appendChild(row);
    total += exp.amount;
  });
  totalDisplay.textContent = `Total Expense: ₹${total}`;
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add Expense
document.getElementById("addExpense").addEventListener("click", () => {
  const expenseName = document.getElementById("expenseName").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const month = document.getElementById("month").value;

  if (!expenseName || !amount || !month) {
    alert("Please fill all fields");
    return;
  }

  expenses.push({ month, name: expenseName, amount });
  renderExpenses();
  document.getElementById("expenseName").value = "";
  document.getElementById("amount").value = "";
});

// Delete Expense
expenseTableBody.addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    const index = e.target.dataset.index;
    expenses.splice(index, 1);
    renderExpenses();
  }
});

// Submit button
document.getElementById("submitExpenses").addEventListener("click", () => {
  alert("✅ Expenses Submitted Successfully!");
  renderHistory();
});

// Sidebar navigation
addExpenseTab.addEventListener("click", () => {
  addExpenseSection.style.display = "block";
  viewHistorySection.style.display = "none";
});

viewHistoryTab.addEventListener("click", () => {
  addExpenseSection.style.display = "none";
  viewHistorySection.style.display = "block";
  renderHistory();
});

// Show Expense History
function renderHistory() {
  historyTableBody.innerHTML = "";
  expenses.forEach((exp) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${exp.month}</td>
      <td>${exp.name}</td>
      <td>₹${exp.amount}</td>
    `;
    historyTableBody.appendChild(row);
  });
}

// Logout + Thank you message
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("username");
  localStorage.removeItem("salary");
  document.querySelector(".main-content").innerHTML = `
    <div style="text-align:center; font-size:40px; font-weight:bold; color:white; margin-top:100px;">
      🎉 Thank You! You have successfully logged out. 🎉
    </div>
  `;
});

renderExpenses();