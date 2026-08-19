const totalBalance = document.getElementById("Balance-data");
const totalIncome = document.getElementById("income-data");
const totalExpense = document.getElementById("expense-data");
const form = document.getElementById("transaction-form");
const historyContainer = document.getElementById("historycontainer");
const filterSelect = document.getElementById("expe-inc-filter");
const loaderOverlay = document.getElementById("loader-overlay");

let allTransactions = []; // Store transactions locally for filtering

// Loader Trigger Functions
const showLoader = () => loaderOverlay.classList.add("active");
const hideLoader = () => loaderOverlay.classList.remove("active");

// 1. GET ALL TRANSACTIONS
const getAllTransactions = async () => {
    showLoader();
    try {
        const response = await fetch("https://expense-tracker-fullstack-z6b9.onrender.com/transaction");
        const data = await response.json();

        allTransactions = data.transactions || [];
        updateDashboard(allTransactions);
        RenderTransactions(allTransactions);
    } catch (err) {
        console.log("Error fetching transactions:", err);
    } finally {
        hideLoader();
    }
};

// 2. DASHBOARD CALCULATIONS
const updateDashboard = (transactions) => {
    const income = transactions
        .filter(t => t.type.toLowerCase() === "income")
        .reduce((sum, t) => sum + Number(t.amount), 0);

    const expense = transactions
        .filter(t => t.type.toLowerCase() === "expense")
        .reduce((sum, t) => sum + Number(t.amount), 0);

    totalIncome.innerText = `₹${income}`;
    totalExpense.innerText = `₹${expense}`;
    totalBalance.innerText = `₹${income - expense}`;
};

// 3. RENDER UI LIST
const RenderTransactions = (transactions) => {
    historyContainer.innerHTML = "";

    if (transactions.length === 0) {
        historyContainer.innerHTML = `<p style="text-align: center; color: #64748B; padding: 10px;">No transactions found.</p>`;
        return;
    }

    const htmlString = transactions.map((transaction) => {
        const { title, amount, type, _id } = transaction; // Destructuring the transaction object
        const isIncome = type.toLowerCase() === "income";
        const amountClass = isIncome ? "income-text" : "expense-text";

        return `
        <div class="transaction-card">
            <div class="info">
                <h3>${title}</h3>
                <span class="type-tag">${type}</span>
            </div>
            <p class="${amountClass}">${isIncome ? "+" : "-"}₹${amount}</p>
            <div class="actions">
                <button class="update-btn" data-id="${_id}" data-title="${title}" data-amount="${amount}" data-type="${type}">Edit</button>
                <button class="delete-btn" data-id="${_id}">Delete</button>
            </div>
        </div>`;
    }).join('');

    historyContainer.innerHTML = htmlString;
};

// 4. ADD TRANSACTION (POST)
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titleInput = document.getElementById("title-input").value.trim();
    const amountInput = document.getElementById("amount-input").value;
    const typeInput = document.getElementById("expe-inc").value;

    if (!titleInput || !amountInput) return;

    showLoader();
    try {
        const res = await fetch("https://expense-tracker-fullstack-z6b9.onrender.com/transaction", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: titleInput,
                amount: Number(amountInput),
                type: typeInput.toLowerCase()
            })
        });

        if (res.ok) {
            form.reset();
            await getAllTransactions();
        }
    } catch (err) {
        console.log("Error adding transaction:", err);
    } finally {
        hideLoader();
    }
});

// 5. FILTER TRANSACTIONS
filterSelect.addEventListener("change", (e) => {
    const selectedFilter = e.target.value.toLowerCase();

    if (selectedFilter === "all") {
        RenderTransactions(allTransactions);
    } else {
        const filtered = allTransactions.filter(t => t.type.toLowerCase() === selectedFilter);
        RenderTransactions(filtered);
    }
});

// 6. DELETE & UPDATE (EVENT DELEGATION)
historyContainer.addEventListener("click", async (e) => {
    const target = e.target;
    const id = target.dataset.id;

    if (!id) return;

    // A. Delete Operation
    if (target.classList.contains("delete-btn")) {
        showLoader();
        try {
            const res = await fetch(`https://expense-tracker-fullstack-z6b9.onrender.com/transaction/${id}`, {
                method: "DELETE"
            });

            if (res.ok) await getAllTransactions();
        } catch (err) {
            console.log("Error deleting transaction:", err);
        } finally {
            hideLoader();
        }
    }

    // B. Update Operation (PATCH)
    if (target.classList.contains("update-btn")) {
        const currentTitle = target.dataset.title;
        const currentAmount = target.dataset.amount;

        const newTitle = prompt("Update Title:", currentTitle);
        const newAmount = prompt("Update Amount:", currentAmount);

        if (newTitle && newAmount) {
            showLoader();
            try {
                const res = await fetch(`https://expense-tracker-fullstack-z6b9.onrender.com/transaction/${id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        title: newTitle,
                        amount: Number(newAmount)
                    })
                });

                if (res.ok) await getAllTransactions();
            } catch (err) {
                console.log("Error updating transaction:", err);
            } finally {
                hideLoader();
            }
        }
    }
});

// INITIAL LOAD
getAllTransactions();