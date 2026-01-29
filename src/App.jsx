import React, { useState } from 'react';
import Form from './components/Form';
import Result from './components/Result';

function App() {
  const [step, setStep] = useState('form'); // 'form' | 'result'
  const [userData, setUserData] = useState(null);

  const handleFormSubmit = (data) => {
    setUserData(data);
    setStep('result');
  };

  const handleReset = () => {
    setUserData(null);
    setStep('form');
  };

  return (
    <div className="app-container">
      <div className="background-stars"></div>
      <div className="content-wrapper">
        {step === 'form' ? (
          <Form onSubmit={handleFormSubmit} />
        ) : (
          <Result data={userData} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}

export default App;
