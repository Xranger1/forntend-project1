import React, { useState } from 'react';

const Setting = ({ darkMode, setDarkMode }) => {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  
  const currencies = [
    { code: 'USD', name: 'US Dollar ($)' },
    { code: 'EUR', name: 'Euro (€)' },
    { code: 'GBP', name: 'British Pound (£)' },
    { code: 'JPY', name: 'Japanese Yen (¥)' },
    { code: 'CAD', name: 'Canadian Dollar (C$)' },
    { code: 'AUD', name: 'Australian Dollar (A$)' },
    { code: 'NAN', name: 'NAIRA(N)' },
  ];

  const handleCurrencyChange = (e) => {
    setSelectedCurrency(e.target.value);
    localStorage.setItem('currency', e.target.value);
  };

  return (
    <div className="settings-container">
      <h1>⚙️ Settings</h1>
      
      <div className="setting-item">
        <h3>Theme</h3>
        <div className="theme-toggle">
          <span>Light</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider"></span>
          </label>
          <span>Dark</span>
        </div>
        <p>Current theme: {darkMode ? 'Dark (Black & Yellow)' : 'Light'}</p>
      </div>

      <div className="setting-item">
        <h3>Currency</h3>
        <select 
          value={selectedCurrency} 
          onChange={handleCurrencyChange}
          className="currency-select"
        >
          {currencies.map(currency => (
            <option key={currency.code} value={currency.code}>
              {currency.name}
            </option>
          ))}
        </select>
        <p>Selected currency: {selectedCurrency}</p>
      </div>

      <div className="setting-item">
        <h3>Data Management</h3>
        <button 
          className="data-btn clear-btn"
          onClick={() => {
            if (window.confirm('Are you sure you want to clear all expense data?')) {
              localStorage.removeItem('expenses');
              window.location.reload();
            }
          }}
        >
          Clear All Data
        </button>
      </div>

      <div className="setting-item">
        <h3>About</h3>
        <p>TALLY 💰v1.0</p>
        <p>track ur spending with ease👍👍,our aim is to help individuals and business imporve the flow of the way their 
          funds are unsed and help make better informed decision withease and without the need for excel by simplifying the process </p>
      </div>
    </div>
  );
};

export default Setting;