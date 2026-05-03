import React from 'react';
import { CheckCircle, Home } from 'lucide-react';

const ConfirmationPage = () => {
  return (
    <div className="wizard-step centered-card-layout" style={{ textAlign: 'center', marginTop: '4rem' }}>
      <div 
        style={{ 
          width: '100px', 
          height: '100px', 
          background: 'rgba(157, 78, 221, 0.2)', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 2rem auto',
          boxShadow: '0 0 30px rgba(157, 78, 221, 0.4)'
        }}
      >
        <CheckCircle size={50} color="var(--accent-purple)" />
      </div>
      
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Request Received
      </h1>
      
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.6' }}>
        Thank you for your submission. We'll review your requirements and get back to you within 24 hours.
      </p>
      
      <button 
        className="btn-secondary" 
        onClick={() => window.location.reload()}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <Home size={18} /> Back to Home
      </button>
    </div>
  );
};

export default ConfirmationPage;
