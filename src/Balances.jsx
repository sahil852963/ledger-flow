import React, { useState } from "react";
import { useLedgerStore } from "./store";
import { ArrowUpCircle, ArrowDownCircle, Scale, PieChart as PieIcon } from "lucide-react";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";


export const Balances = () => {
    const allTransactions = useLedgerStore((state) => state.transactions);
    const [activeIndex, setActiveIndex] = useState(-1);

    let totalIncome = 0;
    let totalExpense = 0;

    allTransactions.forEach((data) => {
        if (data.type === "income") {
            totalIncome += data.amount;
        } else {
            totalExpense += data.amount;
        }
    });

    const hasData = totalIncome > 0 || totalExpense > 0;

    const data = hasData ? [
        { name: 'Income', value: totalIncome },
        { name: 'Expense', value: totalExpense }
    ] : [{ name: 'No Data', value: 1 }];

    const COLORS = hasData ? ['#10b981', '#ef4444'] : ['#e5e7eb'];

    const onPieEnter = (_, index) => {
        setActiveIndex(index);
    };

    return (
        <div className="balances-container">
            <div className="card">
                <div className="card-header">
                    <Scale size={20} />
                    <h3>Overview</h3>
                </div>

                <div className="stats-container">
                    <div className="stat-item">
                        <ArrowDownCircle size={24} className="text-danger" />
                        <span className="stat-label">Expense</span>
                        <span className="stat-value text-danger">${totalExpense.toFixed(2)}</span>
                    </div>
                    <div className="stat-item">
                        <ArrowUpCircle size={24} className="text-success" />
                        <span className="stat-label">Income</span>
                        <span className="stat-value text-success">${totalIncome.toFixed(2)}</span>
                    </div>
                    <div className="stat-item">
                        <Scale size={24} className="text-primary" />
                        <span className="stat-label">Balance</span>
                        <span className="stat-value">${(totalIncome - totalExpense).toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <PieIcon size={20} />
                    <h3>Analytics</h3>
                </div>
                <div className="chart-container" style={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                activeIndex={activeIndex}
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                onMouseEnter={(_, index) => setActiveIndex(index)}
                                onMouseLeave={() => setActiveIndex(-1)}
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                ))}
                            </Pie>

                            {hasData && <Tooltip />}
                        </PieChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    )
}