import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import './UserDetailsForm.css';

const UserDetailsForm = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    category: '',
    location: '',
    annualIncome: '',
    age: '',
    gender: '',
    occupation: '',
    degree: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = t('userProfile.errors.fullNameRequired');
    if (!formData.category) newErrors.category = t('userProfile.errors.categoryRequired');
    if (!formData.location) newErrors.location = t('userProfile.errors.locationRequired');
    if (!formData.age) {
      newErrors.age = t('userProfile.errors.ageRequired');
    } else if (formData.age < 18 || formData.age > 100) {
      newErrors.age = t('userProfile.errors.ageInvalid');
    }
    if (!formData.gender) newErrors.gender = t('userProfile.errors.genderRequired');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.annualIncome) newErrors.annualIncome = t('userProfile.errors.annualIncomeRequired');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    if (!formData.occupation) newErrors.occupation = t('userProfile.errors.occupationRequired');
    if (formData.occupation === 'student' && !formData.degree) {
      newErrors.degree = t('userProfile.errors.degreeRequired');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setLoading(true);
    
    // Save to localStorage for demo
    const userProfile = {
      ...formData,
      userId: localStorage.getItem('userId') || 'demo-user',
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    // Simulate API call
    setTimeout(() => {
      console.log('User Profile Data:', userProfile);
      setLoading(false);
      // Navigate to results page with the data
      navigate('/scheme-results', { state: { userProfile } });
    }, 1500);
  };

  const renderStepIndicator = () => {
    const steps = [
      t('userProfile.progress.step1'),
      t('userProfile.progress.step2'),
      t('userProfile.progress.step3')
    ];
    
    return (
      <div className="step-indicator">
        {steps.map((step, index) => (
          <div key={index} className={`step ${currentStep === index + 1 ? 'active' : ''} ${currentStep > index + 1 ? 'completed' : ''}`}>
            <div className="step-number">{index + 1}</div>
            <div className="step-label">{step}</div>
            {index < steps.length - 1 && <div className="step-line"></div>}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h2>{t('userProfile.title')}</h2>
          <p>{t('userProfile.subtitle')}</p>
        </div>

        {renderStepIndicator()}

        <form onSubmit={handleSubmit}>
          {currentStep === 1 && (
            <div className="form-section fade-in">
              <h3 className="section-title">{t('userProfile.personalInfo')}</h3>
              
              <div className="form-group">
                <label>{t('userProfile.fullName')} <span className="required">*</span></label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder={t('userProfile.fullNamePlaceholder')}
                  className={errors.fullName ? 'error' : ''}
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t('userProfile.category')} <span className="required">*</span></label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={errors.category ? 'error' : ''}
                  >
                    <option value="">{t('userProfile.categoryPlaceholder')}</option>
                    <option value="general">{t('userProfile.categories.general')}</option>
                    <option value="obc">{t('userProfile.categories.obc')}</option>
                    <option value="sc">{t('userProfile.categories.sc')}</option>
                    <option value="st">{t('userProfile.categories.st')}</option>
                    <option value="ews">{t('userProfile.categories.ews')}</option>
                  </select>
                  {errors.category && <span className="error-message">{errors.category}</span>}
                </div>

                <div className="form-group">
                  <label>{t('userProfile.age')} <span className="required">*</span></label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder={t('userProfile.agePlaceholder')}
                    className={errors.age ? 'error' : ''}
                  />
                  {errors.age && <span className="error-message">{errors.age}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t('userProfile.gender')} <span className="required">*</span></label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={errors.gender ? 'error' : ''}
                  >
                    <option value="">Select gender</option>
                    <option value="male">{t('userProfile.genders.male')}</option>
                    <option value="female">{t('userProfile.genders.female')}</option>
                    <option value="other">{t('userProfile.genders.other')}</option>
                  </select>
                  {errors.gender && <span className="error-message">{errors.gender}</span>}
                </div>

                <div className="form-group">
                  <label>{t('userProfile.location')} <span className="required">*</span></label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder={t('userProfile.locationPlaceholder')}
                    className={errors.location ? 'error' : ''}
                  />
                  {errors.location && <span className="error-message">{errors.location}</span>}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="form-section fade-in">
              <h3 className="section-title">{t('userProfile.financialInfo')}</h3>
              
              <div className="form-group">
                <label>{t('userProfile.annualIncome')} <span className="required">*</span></label>
                <select
                  name="annualIncome"
                  value={formData.annualIncome}
                  onChange={handleChange}
                  className={errors.annualIncome ? 'error' : ''}
                >
                  <option value="">{t('userProfile.annualIncomePlaceholder')}</option>
                  <option value="below_1lakh">{t('userProfile.incomeRanges.below1L')}</option>
                  <option value="1lakh_2lakh">{t('userProfile.incomeRanges.1Lto2L')}</option>
                  <option value="2lakh_5lakh">{t('userProfile.incomeRanges.2Lto5L')}</option>
                  <option value="5lakh_10lakh">{t('userProfile.incomeRanges.5Lto10L')}</option>
                  <option value="above_10lakh">{t('userProfile.incomeRanges.above10L')}</option>
                </select>
                {errors.annualIncome && <span className="error-message">{errors.annualIncome}</span>}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="form-section fade-in">
              <h3 className="section-title">{t('userProfile.professionalInfo')}</h3>
              
              <div className="form-group">
                <label>{t('userProfile.occupation')} <span className="required">*</span></label>
                <select
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className={errors.occupation ? 'error' : ''}
                >
                  <option value="">{t('userProfile.occupationPlaceholder')}</option>
                  <option value="student">{t('userProfile.occupations.student')}</option>
                  <option value="farmer">{t('userProfile.occupations.farmer')}</option>
                  <option value="governmentEmployee">{t('userProfile.occupations.governmentEmployee')}</option>
                  <option value="privateEmployee">{t('userProfile.occupations.privateEmployee')}</option>
                  <option value="business">{t('userProfile.occupations.business')}</option>
                  <option value="homemaker">{t('userProfile.occupations.homemaker')}</option>
                  <option value="unemployed">{t('userProfile.occupations.unemployed')}</option>
                  <option value="retired">{t('userProfile.occupations.retired')}</option>
                  <option value="other">{t('userProfile.occupations.other')}</option>
                </select>
                {errors.occupation && <span className="error-message">{errors.occupation}</span>}
              </div>

              {formData.occupation === 'student' && (
                <div className="form-group fade-in">
                  <label>{t('userProfile.degree')} <span className="required">*</span></label>
                  <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    placeholder={t('userProfile.degreePlaceholder')}
                    className={errors.degree ? 'error' : ''}
                  />
                  {errors.degree && <span className="error-message">{errors.degree}</span>}
                  <small className="hint-text">{t('userProfile.degreeHint')}</small>
                </div>
              )}
            </div>
          )}

          <div className="form-actions">
            {currentStep > 1 && (
              <button type="button" onClick={handleBack} className="btn-secondary">
                Back
              </button>
            )}
            {currentStep < 3 ? (
              <button type="button" onClick={handleNext} className="btn-primary">
                Next
              </button>
            ) : (
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? t('userProfile.submitting') : t('userProfile.submitBtn')}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserDetailsForm;