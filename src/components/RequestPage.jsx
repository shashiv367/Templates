import React from 'react';
import { UploadCloud, ArrowRight } from 'lucide-react';

const RequestPage = ({ data, updateData, onNext }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.serviceDetails.trim() && data.description.trim()) {
      onNext();
    }
  };

  return (
    <div className="wizard-step centered-card-layout">
      <h1 className="step-title">Request Service</h1>
      <p className="step-subtitle">Tell us what you need and we'll build it.</p>
      
      <div className="glass-card">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="serviceDetails">Service Details</label>
            <input 
              type="text" 
              id="serviceDetails"
              className="glass-input" 
              placeholder="e.g., E-commerce Website, Landing Page"
              value={data.serviceDetails}
              onChange={(e) => updateData('serviceDetails', e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="description">Project Description</label>
            <textarea 
              id="description"
              className="glass-input" 
              placeholder="Describe your vision, requirements, and goals..."
              rows="5"
              value={data.description}
              onChange={(e) => updateData('description', e.target.value)}
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="input-group" style={{ marginTop: '2rem' }}>
            <label>Documentation (Optional)</label>
            <div 
              style={{ 
                border: '2px dashed var(--glass-border)', 
                borderRadius: '12px', 
                padding: '2rem', 
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: 'rgba(0,0,0,0.1)'
              }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-purple)'}
              onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
            >
              <UploadCloud size={40} color="var(--accent-purple)" style={{ marginBottom: '1rem' }} />
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>Click to upload files or drag and drop</p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', marginTop: '0.5rem' }}>PDF, DOCX, or Images up to 10MB</p>
              <input type="file" style={{ display: 'none' }} />
            </div>
          </div>
          
          <div style={{ marginTop: '3rem' }}>
            <button type="submit" className="btn-primary">
              Continue <ArrowRight size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestPage;
