# 💸 Expense Tracker - Full Stack Web Application

A dynamic, fully responsive Full-Stack Expense Tracker application built using **HTML5, CSS3, JavaScript (ES6+), Node.js, Express.js, and MongoDB Atlas**. 

This application allows users to manage their daily financial transactions with real-time balance updates, full CRUD functionality, filter capabilities, and live cloud deployment.

---

## 🚀 Live Demo

- **Frontend App:** [https://expense-tracker72.netlify.app/](https://expense-tracker72.netlify.app/)
- **Backend API:** [https://expense-tracker-fullstack-z6b9.onrender.com](https://expense-tracker-fullstack-z6b9.onrender.com)

---

## ✨ Features

- 📊 **Real-time Dashboard:** Instant updates on Total Balance, Income, and Expenses.
- ➕ **Add Transactions:** Seamlessly log income or expense transactions with title and amount.
- ✏️ **Edit & Delete:** Update existing transaction details or remove them directly from the UI.
- 🔍 **Filter System:** Sort transactions by **All**, **Income**, or **Expense**.
- ⌛ **Interactive UI:** Smooth loader state during API network requests for enhanced UX.
- 📱 **Responsive Design:** Clean, modern dark-themed UI optimized across desktop and mobile devices.

---

## 🛠️ Tech Stack

**Frontend:**
- HTML5 & CSS3 (Flexbox/Grid layout)
- Vanilla JavaScript (Async/Await, Fetch API, DOM Manipulation)
- Hosted on **Netlify**

**Backend:**
- Node.js & Express.js
- CORS & dotenv integration
- Hosted on **Render**

**Database:**
- MongoDB Atlas (Cloud Database)
- Mongoose ODM

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/transaction` | Fetch all saved transactions |
| `POST` | `/transaction` | Create a new transaction |
| `PATCH` | `/transaction/:id` | Update title or amount of a transaction |
| `DELETE` | `/transaction/:id` | Delete a transaction by ID |

---

## 💻 Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/naman1610k-cloud/Expense-Tracker-Fullstack.git](https://github.com/naman1610k-cloud/Expense-Tracker-Fullstack.git)
   cd Expense-Tracker-Fullstack
