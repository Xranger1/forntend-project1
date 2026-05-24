import React, { useState } from 'react';

const Expense = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  });
  const [showSavedPrompt, setShowSavedPrompt] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit(formData);
    setFormData({
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      type: 'expense'
    });
    
    // Show saved prompt
    setShowSavedPrompt(true);
    
    // Hide prompt after 2 seconds
    setTimeout(() => {
      setShowSavedPrompt(false);
    }, 2000);
  };

  return (
    <div className="expense-form-container">
      <h1>➕ Add New Transaction</h1>
      
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-group">
          <label htmlFor="type">Type:</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($):</label>
          <input
            type="number"
            id="amount"
            name="amount"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="e.g., Groceries, Gas, Salary"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Transaction
        </button>
      </form>
      
      {showSavedPrompt && (
        <div className="saved-prompt">
          Saved!
        </div>
      )}
    </div>
  );
};

export default Expense;