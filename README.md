# Zorvyn Finance Dashboard UI

##  Overview

This project is a simple and interactive finance dashboard built using React.
The goal was to design a clean interface where users can track their financial activity, understand spending patterns, and explore transactions easily.

Instead of focusing on complexity, I focused on clarity, usability, and real-world data representation.

---

##  Key Items

### 1. Dashboard Overview

* Displays key financial metrics:

  * Total Balance
  * Total Income
  * Total Expense
  * Savings
* Line chart showing monthly income, expense, and savings trend
* Pie chart showing category-wise expense distribution

---

### 2. Transactions Section

* Displays all transactions with:

  * Date
  * Description
  * Category
  * Type (Income/Expense)
  * Amount
* Includes:

  * Search functionality
  * Filtering by type (income/expense)
  * Clean card-based layout for readability

---

### 3. Role-Based UI (Frontend Simulation)

* Two roles:

  * **Viewer** → Can only view data
  * **Admin** → Can add new transactions
* Role switching implemented using a dropdown for demonstration

---

### 4. Insights Section

* Monthly savings comparison (bar chart)
* Top 3 spending categories with percentage contribution
* Helps in quickly understanding where most money is spent

---

## Strategies I used 

* Used React functional components with hooks
* Managed global state using Context API
* Data is stored as a static dataset to simulate real transactions
* Charts are built using Recharts for simplicity and clarity

The main idea was to:

* Keep components reusable
* Separate logic (data processing) from UI
* Make the UI intuitive and easy to understand

---

## ⚙️ Setup Instructions

1. Clone the repository

```bash
git clone https://github.com/Aman-singh177/Finance-Dashboard.git
```

2. Navigate to project folder

```bash
cd zorvyn-finance-dashboard
```

3. Install dependencies

```bash
npm install
```

4. Start the app

```bash
npm start
```

---

##  Edge Cases Handled

* Handles empty data safely (no crashes if dataset is empty)
* Default values used to prevent undefined errors
* Input validation while adding transactions
* Proper handling of income vs expense calculations
* Scrollable transaction list for large data

---

##  UI & UX Decisions

* Simple and clean layout to avoid clutter
* Color coding:

  * Green → Income
  * Red → Expense
* Responsive layout using flexbox
* Scroll support for better usability
* Rounded cards and spacing for modern feel

## Final Note

This project focuses on showcasing frontend fundamentals like component design, state management, and data visualization.

The goal was not to make it overly complex, but to build something clean, functional, and easy to understand.
