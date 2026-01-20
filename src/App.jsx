import { useState } from 'react'
import { TransactionForm } from './TransactionForm.jsx';
import { TransactionList } from './TransactionList.jsx'
import { Balances } from './Balances.jsx';

function App() {

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">LedgerFlow</h1>
      </header>
      <div className="dashboard-content">
        <Balances />
        <div className="bottom-row">
          <TransactionForm />
          <TransactionList />
        </div>
      </div>
    </div>
  )
}

export default App
