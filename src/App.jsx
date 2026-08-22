import React, { useState } from 'react';
import SignInForm from './components/SignInForm';
import SignUpForm from './components/SignUpForm';

function App() {
  const [currentView, setCurrentView] = useState('signin'); // 'signin' or 'signup'

  const toggleView = () => {
    setCurrentView(currentView === 'signin' ? 'signup' : 'signin');
  };

  return (
    <div className="app-container">
      {/* Left Pane - Illustration */}
      <div className="pane-left">
        <div className="illustration-container">
          {/* Using the copied image from public folder */}
          <img src="/illustration.jpg" alt="HR Onboarding" className="illustration-img" />
        </div>
        <div className="marketing-text">
          <h1 className="marketing-title">Onboarding New Talent with Digital HRMS</h1>
          <p className="marketing-subtitle">
            Everything you need in an easily customizable dashboard to manage your employees efficiently.
          </p>
          <div className="pagination-dots">
            <div className="dot active"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </div>

      {/* Right Pane - Form */}
      <div className="pane-right">
        {currentView === 'signin' ? (
          <SignInForm onToggleView={toggleView} />
        ) : (
          <SignUpForm onToggleView={toggleView} />
        )}
      </div>
    </div>
  );
}

export default App;
