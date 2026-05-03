import { useState } from 'react';
import RequestPage from './components/RequestPage';
import TemplateSelectionPage from './components/TemplateSelectionPage';
import TemplateCustomizationPage from './components/TemplateCustomizationPage';
import ContactDetailsPage from './components/ContactDetailsPage';
import ConfirmationPage from './components/ConfirmationPage';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceDetails: '',
    description: '',
    documentation: null,
    selectedTemplateId: null,
    customization: {
      showHero: true,
      showFeatures: true,
      showTestimonials: true,
      primaryColor: '#9d4edd',
      headlineText: 'Your Awesome Website'
    },
    contact: {
      name: '',
      email: '',
      phone: ''
    }
  });

  const updateFormData = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const nextStep = () => {
    setStep(prev => Math.min(prev + 1, 5));
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  // Calculate progress percentage
  const progress = ((step - 1) / 4) * 100;

  return (
    <>
      {step < 5 && (
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
      )}
      
      <div className="app-container">
        {step === 1 && (
          <RequestPage 
            data={formData} 
            updateData={updateFormData} 
            onNext={nextStep} 
          />
        )}
        
        {step === 2 && (
          <TemplateSelectionPage 
            data={formData} 
            updateData={updateFormData} 
            onNext={nextStep} 
            onPrev={prevStep}
          />
        )}
        
        {step === 3 && (
          <TemplateCustomizationPage 
            data={formData} 
            updateData={updateFormData} 
            onNext={nextStep} 
            onPrev={prevStep}
          />
        )}
        
        {step === 4 && (
          <ContactDetailsPage 
            data={formData} 
            updateData={(key, value) => updateFormData('contact', { ...formData.contact, [key]: value })} 
            onNext={nextStep} 
            onPrev={prevStep}
          />
        )}
        
        {step === 5 && (
          <ConfirmationPage />
        )}
      </div>
    </>
  );
}

export default App;
