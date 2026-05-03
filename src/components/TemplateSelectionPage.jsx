import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const templates = [
  { id: 1, name: 'SaaS Alpha', type: 'Software Landing', color: '#9d4edd', image: 'linear-gradient(45deg, #1a1a2e, #16213e)' },
  { id: 2, name: 'Nova E-Comm', type: 'Storefront', color: '#4361ee', image: 'linear-gradient(45deg, #0f2027, #203a43)' },
  { id: 3, name: 'Agency Pro', type: 'Portfolio', color: '#f72585', image: 'linear-gradient(45deg, #2c3e50, #3498db)' },
  { id: 4, name: 'Fintech Flow', type: 'Dashboard App', color: '#4cc9f0', image: 'linear-gradient(45deg, #000000, #434343)' },
  { id: 5, name: 'Wellness Web', type: 'Booking / Service', color: '#00b894', image: 'linear-gradient(45deg, #11998e, #38ef7d)' },
  { id: 6, name: 'Crypto Core', type: 'Web3 / Defi', color: '#f39c12', image: 'linear-gradient(45deg, #141E30, #243B55)' },
];

const TemplateSelectionPage = ({ data, updateData, onNext, onPrev }) => {

  const handleSelect = (id) => {
    updateData('selectedTemplateId', id);
  };

  const handleContinue = () => {
    if (data.selectedTemplateId) {
      onNext();
    }
  };

  return (
    <div className="wizard-step">
      <h1 className="step-title">Choose a Template</h1>
      <p className="step-subtitle">Select a starting point for your project.</p>
      
      <div className="grid-layout">
        {templates.map(template => {
          const isSelected = data.selectedTemplateId === template.id;
          return (
            <div 
              key={template.id}
              className="glass-card"
              style={{
                cursor: 'pointer',
                padding: '1.5rem',
                border: isSelected ? `2px solid ${template.color}` : '1px solid var(--glass-border)',
                boxShadow: isSelected ? `0 0 20px ${template.color}40` : '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
                transform: isSelected ? 'translateY(-5px)' : 'none'
              }}
              onClick={() => handleSelect(template.id)}
            >
              <div 
                style={{ 
                  height: '200px', 
                  borderRadius: '12px', 
                  background: template.image,
                  marginBottom: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Mock abstract UI in placeholder */}
                <div style={{ position: 'absolute', top: '10px', left: '10px', right: '10px', height: '20px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                <div style={{ position: 'absolute', top: '40px', left: '10px', width: '40%', height: '60px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                <div style={{ position: 'absolute', top: '40px', right: '10px', width: '50%', height: '120px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                
                {isSelected && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: template.color,
                    borderRadius: '50%',
                    padding: '2px',
                    display: 'flex'
                  }}>
                    <CheckCircle2 size={24} color="#fff" />
                  </div>
                )}
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>{template.name}</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>{template.type}</p>
            </div>
          );
        })}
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
        <button 
          type="button" 
          className="btn-primary" 
          onClick={handleContinue}
          disabled={!data.selectedTemplateId}
          style={{ width: 'auto', opacity: !data.selectedTemplateId ? 0.5 : 1, cursor: !data.selectedTemplateId ? 'not-allowed' : 'pointer' }}
        >
          Choose Template <ArrowRight size={20} style={{ marginLeft: '0.5rem', verticalAlign: 'middle' }} />
        </button>
      </div>
    </div>
  );
};

export default TemplateSelectionPage;
