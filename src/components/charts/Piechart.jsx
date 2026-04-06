import React, { useContext } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { AppContext } from "../../context/AppContext";

const COLORS = [
  "#3b82f6", "#22c55e", "#f59e0b", "#ef4444",
  "#8b5cf6", "#14b8a6", "#f97316"
];

const Piechart = () => {
  const { userdata } = useContext(AppContext);

  const expenses = userdata.filter(item => item.type === "expense");

  const categoryMap = {};
  expenses.forEach(item => {
    if (!categoryMap[item.category]) {
      categoryMap[item.category] = 0;
    }
    categoryMap[item.category] += item.amount;
  });

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  const chartData = Object.keys(categoryMap).map(category => ({
    name: category,
    value: categoryMap[category],
    percentage: ((categoryMap[category] / totalExpense) * 100).toFixed(1)
  }));

  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h2>Expense Distribution</h2>

      <PieChart width={500} height={400}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={120}
          label={({ name, percentage }) => `${name} ${percentage}%`}
        >
          {chartData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default Piechart;