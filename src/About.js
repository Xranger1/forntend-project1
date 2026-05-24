import React  from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h1>📊 About Tally</h1>
          <p>Your personal finance companion</p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <h2>What is Tally?</h2>
            <p>
              Tally is a personal finance tracking application designed to help you manage your income and expenses effortlessly. 
              Whether you're budgeting for the month, tracking your spending habits, or planning for future goals, Tally provides 
              the tools you need to stay on top of your finances.
            </p>
          </div>

          <div className="about-section">
            <h2>Features</h2>
            <ul className="features-list">
              <li>📊 Track income and expenses with visual charts</li>
              <li>🔐 Secure login and data protection</li>
              <li>📅 Time-based filtering (7, 14, 30, 60, 90 days, 1 year)</li>
              <li>📈 Visualize your spending patterns</li>
              <li>📋 View detailed transaction history</li>
              <li>🌙 Dark/Light mode support</li>
            </ul>
          </div>

          <div className="about-section">
            <h2>How It Works</h2>
            <ol className="process-list">
              <li><strong>Sign Up:</strong> Create a secure account</li>
              <li><strong>Add Transactions:</strong> Log your income and expenses</li>
              <li><strong>Visualize:</strong> See your spending patterns in beautiful charts</li>
              <li><strong>Analyze:</strong> Review your financial trends</li>

            </ol>
          </div>

          <div className="about-section">
            <h2>Privacy & Security</h2>
            <p>
              We take your financial privacy seriously. All your data is stored locally on your device and is never transmitted 
              to external servers. Your financial information remains completely private and secure.
            </p>
          </div>

          <div className="about-section">
            <h2>Technology Stack</h2>
            <div className="tech-stack">
              <span className="tech-item">React</span>
              <span className="tech-item">JavaScript</span>
              <span className="tech-item">CSS3</span>
              <span className="tech-item">HTML5</span>
              <span className="tech-item">Chart.js</span>
              <span className="tech-item">LocalStorage</span>
            </div>
          </div>

          <div className="about-section">
            <h2>Contact Us</h2>
            <p>
              Have questions, suggestions, or feedback? We'd love to hear from you!
            </p>
            <div className="contact-info">
              <p>Email: support@tallyfinance.com</p>
              <p>GitHub: github.com/tally-finance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;