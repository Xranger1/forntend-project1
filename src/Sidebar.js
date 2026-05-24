import React, { useState, useEffect } from 'react';

const Sidebar = ({ currentView, setCurrentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'form', label: 'Add Expense' },
    { key: 'history', label: 'History' },
    { key: 'about', label: 'About' },
    { key: 'settings', label: 'Settings' }
  ];

  const handleMenuItemClick = (view) => {
    setCurrentView(view);
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  if (isMobile) {
    return (
      <>
        <button 
          className="sidebar-toggle-mobile" 
          onClick={toggleSidebar}
          aria-label="Toggle Menu"
        >
          ☰
        </button>
        
        <div className={`sidebar-mobile ${isOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <div className="logo">📊 Tally</div>
            <button 
              className="close-btn" 
              onClick={toggleSidebar}
              aria-label="Close Menu"
            >
              ×
            </button>
          </div>
          <nav className="menu">
            {menuItems.map(item => (
              <button
                key={item.key}
                className={`menu-item ${currentView === item.key ? 'active' : ''}`}
                onClick={() => handleMenuItemClick(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        
        {isOpen && (
          <div 
            className="sidebar-overlay" 
            onClick={toggleSidebar}
            aria-hidden="true"
          ></div>
        )}
      </>
    );
  }

  return (
    <div className="sidebar">
      <div className="logo">📊 Tally</div>
      <nav className="menu">
        {menuItems.map(item => (
          <button
            key={item.key}
            className={`menu-item ${currentView === item.key ? 'active' : ''}`}
            onClick={() => handleMenuItemClick(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;