import { useLedgerStore } from "./store";
import { Trash2, History } from "lucide-react";

export const TransactionList = () => {

    const allTransactions = useLedgerStore((state) => state.transactions);
    const deleteTransactions = useLedgerStore((state) => state.deleteTransactions);

    const handleDeleteTrasaction = (id) => {
        deleteTransactions(id);
    }

    return (
        <div className="card">
            <div className="card-header">
                <History size={20} />
                <h3>Recent Transactions</h3>
            </div>
            <div className="transaction-list">
                {
                    allTransactions.map((data) => {
                        const { date, description, type, amount, id } = data;
                        return (
                            <div key={id} className="transaction-item">
                                <div className="t-info">
                                    <h4>{description}</h4>
                                    <span className="t-date">{date}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <span className={`t-amount ${type === 'income' ? 'text-success' : 'text-danger'}`}>
                                        {type === 'income' ? '+' : '-'}${amount}
                                    </span>
                                    <button className="btn-delete" onClick={() => handleDeleteTrasaction(id)}>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}