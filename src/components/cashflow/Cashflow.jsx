import React, { useContext } from 'react';
import './Cashflow.css';
import { AppContext } from '../../context/AppContext';

const Cashflow = () => {
  const { userdata } = useContext(AppContext);

  const income = userdata
    .filter(item => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = userdata
    .filter(item => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const savings = income - expense;

  const totalBalance = userdata.reduce((acc, item) => {
    return item.type === "income"
        ? acc + item.amount
        : acc - item.amount;
    }, 0);

  const formatMoney = (num) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(num);

  return (
    <div className='cashf'>
      <h2>Cashflow</h2>

      <div className="cashflow">
        <div className="card balance">
          <h2>Total Balance</h2>
          <h3>{formatMoney(totalBalance)}</h3>
        </div>

        <div className="card income">
          <h2>Income</h2>
          <h3>{formatMoney(income)}</h3>
        </div>

        <div className="card expense">
          <h2>Expense</h2>
          <h3>{formatMoney(expense)}</h3>
        </div>

        <div className="card savings">
          <h2>Savings</h2>
          <h3>{formatMoney(savings)}</h3>
        </div>
      </div>
    </div>
  );
};

export default Cashflow;