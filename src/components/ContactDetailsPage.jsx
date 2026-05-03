import React from 'react';
import { ArrowLeft, Send } from 'lucide-react';

const ContactDetailsPage = ({ data, updateData, onNext, onPrev }) => {
  const { contact } = data;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (contact.name && contact.email && contact.phone) {
      onNext();
    }
  };

  return (
    <div className="wizard-step centered-card-layout">
      <h1 className="step-title">Almost There</h1>
      <p className="step-subtitle">Where should we send your proposal and details?</p>
      
      <div className="glass-card">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name"
              className="glass-input" 
              placeholder="John Doe"
              value={contact.name}
              onChange={(e) => updateData('name', e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email"
              className="glass-input" 
              placeholder="john@example.com"
              value={contact.email}
              onChange={(e) => updateData('email', e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="phone">Phone / WhatsApp</label>
            <input 
              type="tel" 
              id="phone"
              className="glass-input" 
              placeholder="+1 (555) 000-0000"
              value={contact.phone}
              onChange={(e) => updateData('phone', e.target.value)}
              required
            />
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginTop: '3rem',
            gap: '1rem' 
          }}>
            <button type="button" className="btn-secondary" onClick={onPrev} style={{ width: 'auto' }}>
              <ArrowLeft size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} /> Back
            </button>
            <button type="submit" className="btn-primary" style={{ flex: 1 }}>
              Submit Request <Send size={20} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactDetailsPage;
