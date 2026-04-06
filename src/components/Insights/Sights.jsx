import React, { useContext } from "react";
import "./Sights.css";
import { AppContext } from "../../context/AppContext";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";
import food from "../../assets/food.png";
import house from "../../assets/house.png";
import shoping from "../../assets/shoping.png";

const Sights = () => {
    const { userdata } = useContext(AppContext);
    const monthlyData = {};

    userdata.forEach((item) => {
        const month = new Date(item.date).toLocaleString("default", {
        month: "short",
        });

        if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 };
        }

        if (item.type === "income") {
        monthlyData[month].income += item.amount;
        } else {
        monthlyData[month].expense += item.amount;
        }
    });

    const chartData = Object.keys(monthlyData).map((month) => {
        const income = monthlyData[month].income;
        const expense = monthlyData[month].expense;
        const savings = income - expense;

        return {
        month,
        savings,
        };
    });

    const avgSavings =
        chartData.reduce((acc, item) => acc + item.savings, 0) /
        chartData.length; 

    const categoryMap = {};

    userdata.forEach((item) => {
        if (item.type === "expense") {
        if (!categoryMap[item.category]) {
            categoryMap[item.category] = 0;
        }
        categoryMap[item.category] += item.amount;
        }
    });

    const totalExpense = Object.values(categoryMap).reduce(
        (acc, val) => acc + val,
        0
    );

    const topCategories = Object.keys(categoryMap)
        .map((cat) => ({
        name: cat,
        amount: categoryMap[cat],
        percent: ((categoryMap[cat] / totalExpense) * 100).toFixed(1),
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 3);

    const first = topCategories[0];
    const second = topCategories[1];
    const third = topCategories[2];

  return (
    <div className="insights">
 
        <p className="vb">Monthly Savings Trend</p>
        
        <div  className="barchart" >
            <ResponsiveContainer >
                <BarChart data={chartData} >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />

                    <Bar dataKey="savings">
                    {chartData.map((item, index) => (
                        <Cell
                        key={index}
                        fill={item.savings >= avgSavings ? "#22c55e" : "#ef4444"}
                        />
                    ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer> 
        </div>

        <h1 className="spending">Top 3 Spending Categories</h1>
        
        <div className="top-cards">
            <div className="top-card">
                <div>
                    <h3>#1 {first?.name}</h3>
                    <p>₹{first?.amount}</p>
                    <span>{first?.percent}%</span>
                </div>
                <div>
                    <img src={house} alt="house to live"/>
                </div>
            </div>
            
            <div className="top-card">
                <div>
                    <h3>#2 {second?.name}</h3>
                    <p>₹{second?.amount}</p>
                    <span>{second?.percent}%</span>
                </div>
                <div>
                    <img src={shoping} alt="shoping items"/> 
                </div>
            </div>

            <div className="top-card">
                <div>
                    <h3>#3 {third?.name}</h3>
                    <p>₹{third?.amount}</p>
                    <span>{third?.percent}%</span>
                </div>
                <div>
                    <img src={food} alt="food to eat"/>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Sights;