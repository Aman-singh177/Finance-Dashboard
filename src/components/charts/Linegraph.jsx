import React, { useContext } from 'react' 
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { AppContext } from '../../context/AppContext';
import { ResponsiveContainer } from "recharts";

const Linegraph = () => {
    const {userdata} = useContext(AppContext);
        
    const monthlyData = {};

    userdata.forEach((item) => {
        const month = new Date(item.date).toLocaleString("default", { month: "short" });

        if (!monthlyData[month]) {
        monthlyData[month] = {
            name: month,
            income: 0,
            expense: 0,
        };
        }

        if (item.type === "income") {
        monthlyData[month].income += item.amount;
        } else {
        monthlyData[month].expense += item.amount;
        }
    });

    const chartData = Object.values(monthlyData).map(item => ({
        ...item,
        savings: item.income - item.expense
    }));
  return (
    <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(127, 70, 70, 0.1)",
        width: "750px",
      }}>
        <h3 >Money Cashflow</h3>
        <br></br>
        <ResponsiveContainer width="100%" height={400}  >
            <LineChart width={700}  height={400} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 14, fill: "#333" }} axisLine={{ stroke: "#555", strokeWidth: 2 }}
  tickLine={{ stroke: "#555" }} padding={{ left: 20, right: 20 }} 
                />
                <YAxis  axisLine={{ stroke: "#555", strokeWidth: 2 }} 
  tickLine={{ stroke: "#555" }} tickFormatter={(value) => `₹${value / 1000}k`}
  />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="income" stroke='green' />
                <Line type="monotone" dataKey="expense" stroke='red' />
                <Line type="monotone" dataKey="savings" stroke='blue' />
            </LineChart>
        </ResponsiveContainer>
    </div>
  )
}

export default Linegraph
