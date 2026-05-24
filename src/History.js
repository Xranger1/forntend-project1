import React, { useMemo } from 'react';

const History = ({ expenses }) => {
  // Sort expenses by date (newest first)
  const sortedExpenses = useMemo(() => {
    return [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses]);

  // Group expenses by date
  const expensesByDate = useMemo(() => {
    const grouped = {};
    
    sortedExpenses.forEach(expense => {
      const date = expense.date;
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(expense);
    });
    
    return grouped;
  }, [sortedExpenses]);

  // Calculate totals
  const totalExpenses = useMemo(() => {
    return expenses
      .filter(expense => expense.type === 'expense')
      .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  }, [expenses]);

  const totalIncome = useMemo(() => {
    return expenses
      .filter(expense => expense.type === 'income')
      .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  }, [expenses]);

  const netTotal = totalIncome - totalExpenses;

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="history-page">
      <h1>📜 Transaction History</h1>
      
      <div className="history-summary">
        <div className="summary-card">
          <h3>Total Expenses</h3>
          <p className="expense-amount">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Total Income</h3>
          <p className="income-amount">${totalIncome.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Net Total</h3>
          <p className={netTotal >= 0 ? 'positive-amount' : 'negative-amount'}>
            ${netTotal.toFixed(2)}
          </p>
        </div>
      </div>

      {sortedExpenses.length === 0 ? (
        <div className="no-transactions">
          <h3>No transactions found</h3>
          <p>Add some expenses or income to see your history here!</p>
        </div>
      ) : (
        <div className="transactions-list">
          {Object.entries(expensesByDate).map(([date, dailyExpenses]) => (
            <div key={date} className="daily-transactions">
              <h2 className="date-header">{formatDate(date)}</h2>
              {dailyExpenses.map(expense => (
                <div 
                  key={expense.id} 
                  className={`transaction-item ${expense.type === 'income' ? 'income' : 'expense'}`}
                >
                  <div className="transaction-info">
                    <span className="description">{expense.description}</span>
                    <span className="type">{expense.type}</span>
                  </div>
                  <span className={`amount ${expense.type === 'income' ? 'income' : 'expense'}`}>
                    {expense.type === 'income' ? '+' : '-'}${parseFloat(expense.amount).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;