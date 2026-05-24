import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import Expense from './Expense';
import Setting from './Setting';
import History from './History';
import About from './About';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true;
  });

  // Save to localStorage whenever expenses or darkMode changes
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      date: expense.date || new Date().toISOString().split('T')[0]
    };
    setExpenses([...expenses, newExpense]);
  };

  const renderCurrentView = () => {
    // Clear any previous view before rendering new one
    switch(currentView) {
      case 'dashboard':
        return <Dashboard key="dashboard" expenses={expenses} />;
      case 'form':
        return <Expense key="form" onSubmit={addExpense} />;
      case 'history':
        return <History key="history" expenses={expenses} />;
      case 'about':
        return <About key="about" />;
      case 'settings':
        return <Setting
          key="settings"
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
          expenses={expenses}
        />;
      default:
        return <Dashboard key="default" expenses={expenses} />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <Sidebar 
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      <main className="main-content">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App; 