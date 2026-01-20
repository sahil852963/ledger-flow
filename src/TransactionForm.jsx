import { useState } from "react";
import { useLedgerStore } from "./store";
import { PlusCircle, Wallet, Tag } from "lucide-react";

export const TransactionForm = () => {

    const addTransactions = useLedgerStore((state) => state.addTransactions);

    const [currentTrans, setCurrentTrans] = useState({
        desc: "",
        amount: "",
        type: "expense",
    });

    const handleAddTransaction = () => {
        if (currentTrans.desc.trim().length === 0 || currentTrans.amount <= 0) return;

        addTransactions({...currentTrans, amount:parseFloat(currentTrans.amount)});
        

        setCurrentTrans({
            desc: "",
            amount: "",
            type: "expense",
        })
        console.log(currentTrans)
    }
    return (
        <div className="card">
            <div className="card-header">
                <PlusCircle size={20} />
                <h3>Add Transaction</h3>
            </div>
            
            <div className="form-group">
                <label className="form-label">Description</label>
                <div className="input-wrapper">
                    <Tag className="input-icon" size={16} />
                    <input 
                        className="form-input"
                        placeholder="Groceries, Salary, etc."
                        onChange={(e) => setCurrentTrans({ ...currentTrans, desc: e.target.value })} 
                        type="text" 
                        value={currentTrans.desc} 
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">Amount</label>
                <div className="input-wrapper">
                    <Wallet className="input-icon" size={16} />
                    <input 
                        className="form-input"
                        placeholder="0.00"
                        onChange={(e) => setCurrentTrans({ ...currentTrans, amount: e.target.value })} 
                        type="number" 
                        value={currentTrans.amount} 
                    />
                </div>
            </div>

            <div className="type-selector">
                <label className={`radio-label ${currentTrans.type === "expense" ? "active expense" : ""}`}>
                    <input className="radio-input" checked={currentTrans.type === "expense"} onChange={() => setCurrentTrans({ ...currentTrans, type: "expense" })} type="radio" name="type" />
                    Expense
                </label>
                <label className={`radio-label ${currentTrans.type === "income" ? "active income" : ""}`}>
                    <input className="radio-input" checked={currentTrans.type === "income"} onChange={() => setCurrentTrans({ ...currentTrans, type: "income" })} type="radio" name="type" />
                    Income
                </label>
            </div>

            <button className="btn-primary" onClick={handleAddTransaction}>
                <PlusCircle size={18} /> Add Transaction 
            </button>
        </div>
    )
}