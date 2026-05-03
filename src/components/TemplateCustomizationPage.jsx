import React from 'react';
import { ArrowLeft, ArrowRight, Type, Palette, LayoutTemplate } from 'lucide-react';

const TemplateCustomizationPage = ({ data, updateData, onNext, onPrev }) => {
  const { customization } = data;

  const handleCustomizationChange = (key, value) => {
    updateData('customization', {
      ...customization,
      [key]: value
    });
  };

  return (
    <div className="wizard-step" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="step-title">Customize Template</h1>
      <p className="step-subtitle">Adjust the structure and look of your selected template.</p>
      
      <div style={{ display: 'flex', gap: '2rem', minHeight: '600px' }}>
        {/* Sidebar Controls */}
        <div className="glass-card" style={{ width: '350px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.2rem' }}>
              <LayoutTemplate size={20} color="var(--accent-purple)" /> Sections
            </h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={customization.showHero}
                onChange={(e) => handleCustomizationChange('showHero', e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent-purple)' }}
              />
              Hero Section
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={customization.showFeatures}
                onChange={(e) => handleCustomizationChange('showFeatures', e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent-purple)' }}
              />
              Features Grid
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={customization.showTestimonials}
                onChange={(e) => handleCustomizationChange('showTestimonials', e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: 'var(--accent-purple)' }}
              />
              Testimonials
            </label>
          </div>

          <div style={{ height: '1px', background: 'var(--glass-border)' }}></div>

          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.2rem' }}>
              <Type size={20} color="var(--accent-purple)" /> Content
            </h3>
            <div className="input-group">
              <label>Headline Text</label>
              <input 
                type="text" 
                className="glass-input" 
                value={customization.headlineText}
                onChange={(e) => handleCustomizationChange('headlineText', e.target.value)}
              />
            </div>
          </div>

          <div style={{ height: '1px', background: 'var(--glass-border)' }}></div>

          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.2rem' }}>
              <Palette size={20} color="var(--accent-purple)" /> Color Palette
            </h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['#9d4edd', '#4361ee', '#f72585', '#00b894', '#f39c12'].map(color => (
                <div 
                  key={color}
                  onClick={() => handleCustomizationChange('primaryColor', color)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: color,
                    cursor: 'pointer',
                    border: customization.primaryColor === color ? '3px solid #fff' : 'none',
                    boxShadow: customization.primaryColor === color ? `0 0 15px ${color}` : 'none',
                    transition: 'all 0.2s ease'
                  }}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Live Preview Area */}
        <div className="glass-card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
          </div>
          
          <div style={{ flex: 1, padding: '2rem', background: 'rgba(255,255,255,0.02)', overflowY: 'auto' }}>
            
            {customization.showHero && (
              <div style={{ 
                textAlign: 'center', 
                padding: '4rem 2rem', 
                background: `linear-gradient(135deg, rgba(0,0,0,0.5), transparent)`,
                borderRadius: '16px',
                border: `1px solid ${customization.primaryColor}40`,
                marginBottom: '2rem'
              }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{customization.headlineText}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem auto' }}>
                  A modern, scalable solution tailored just for you.
                </p>
                <button style={{ 
                  background: customization.primaryColor, 
                  color: '#fff', 
                  border: 'none', 
                  padding: '0.8rem 2rem', 
                  borderRadius: '8px',
                  fontWeight: 'bold'
                }}>
                  Get Started
                </button>
              </div>
            )}

            {customization.showFeatures && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                {[1, 2, 3, 4].map(i => (
                  <div key={i} style={{ 
                    padding: '1.5rem', 
                    background: 'rgba(255,255,255,0.05)', 
                    borderRadius: '12px' 
                  }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: customization.primaryColor, marginBottom: '1rem', opacity: 0.8 }}></div>
                    <div style={{ height: '16px', width: '60%', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                    <div style={{ height: '12px', width: '90%', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                  </div>
                ))}
              </div>
            )}

            {customization.showTestimonials && (
              <div style={{ 
                padding: '2rem', 
                background: 'rgba(255,255,255,0.05)', 
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', margin: '0 auto 1rem auto' }}></div>
                <div style={{ height: '16px', width: '80%', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', margin: '0 auto 1rem auto' }}></div>
                <div style={{ height: '12px', width: '30%', background: customization.primaryColor, borderRadius: '4px', margin: '0 auto' }}></div>
              </div>
            )}

          </div>
        </div>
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
          onClick={onNext}
          style={{ width: 'auto' }}
        >
          Continue <ArrowRight size={20} style={{ marginLeft: '0.5rem', verticalAlign: 'middle' }} />
        </button>
      </div>
    </div>
  );
};

export default TemplateCustomizationPage;
