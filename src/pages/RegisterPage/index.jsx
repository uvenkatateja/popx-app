import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatLabelInput from '../../components/FloatLabelInput';
import RadioGroup from '../../components/RadioGroup';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants';

const AGENCY_OPTIONS = [
  { label: 'Yes', value: 'yes' },
  { label: 'No', value: 'no' },
];

const PasswordError = ({ pwd }) => {
  const rules = [
    { label: 'At least 8 characters', valid: pwd.length >= 8 },
    { label: 'One uppercase letter', valid: /[A-Z]/.test(pwd) },
    { label: 'One number', valid: /[0-9]/.test(pwd) },
    { label: 'One special character', valid: /[^A-Za-z0-9]/.test(pwd) },
  ];

  return (
    <div className="flex flex-col mt-1 mb-2">
      {rules.map((rule, idx) => (
        <div
          key={idx}
          className={`flex items-center gap-1.5 text-[12px] mb-0.5 ${
            rule.valid ? 'text-green-500' : 'text-[#E74C3C]'
          }`}
        >
          {rule.valid ? (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12"></path>
            </svg>
          )}
          {rule.label}
        </div>
      ))}
      <div className="text-[#E74C3C] text-[12px] mt-0.5">Password does not meet requirements.</div>
    </div>
  );
};

const checkPasswordValid = (pwd) => {
  return pwd.length >= 8 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd);
};

const checkEmailValid = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const checkPhoneValid = (phone) => {
  return phone.length === 10;
};

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
  });
  const [isAgency, setIsAgency] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleChange = useCallback((field, value) => {
    let finalValue = value;
    if (field === 'phone') {
      // Strip any non-digit characters and limit to 10 digits
      finalValue = value.replace(/\D/g, '').slice(0, 10);
    }
    
    setFormData((prev) => ({ ...prev, [field]: finalValue }));
    if (submitted) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }, [submitted]);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }
    if (!checkPhoneValid(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }
    if (!checkEmailValid(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!checkPasswordValid(formData.password)) {
      newErrors.password = <PasswordError pwd={formData.password} />;
    }
    if (!isAgency) {
      newErrors.agency = 'Please select an option.';
    }
    return newErrors;
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    
    setIsLoading(true);
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 800));
    register({ ...formData, isAgency });
    setIsLoading(false);
    navigate(ROUTES.ACCOUNT);
  };

  const isFormValid =
    formData.fullName.trim() !== '' &&
    checkPhoneValid(formData.phone) &&
    checkEmailValid(formData.email) &&
    checkPasswordValid(formData.password) &&
    isAgency !== '';

  return (
    <div className="flex flex-col flex-1 px-6 pt-6 pb-[80px] overflow-y-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="self-start mb-4 text-gray-500 hover:text-gray-800 transition-colors"
        aria-label="Go back"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      <h1 className="text-[26px] font-bold text-[#1A1A1A] leading-snug mb-7">
        Create your
        <br />
        PopX account
      </h1>
      <FloatLabelInput
        label="Full Name*"
        type="text"
        placeholder="Marry Doe"
        value={formData.fullName}
        onChange={(e) => handleChange('fullName', e.target.value)}
        error={submitted ? errors.fullName : ''}
      />
      <FloatLabelInput
        label="Phone number*"
        type="tel"
        placeholder="10-digit number"
        value={formData.phone}
        onChange={(e) => handleChange('phone', e.target.value)}
        error={submitted ? errors.phone : ''}
      />
      <FloatLabelInput
        label="Email address*"
        type="email"
        placeholder="example@email.com"
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        error={submitted ? errors.email : ''}
      />
      <FloatLabelInput
        label="Password*"
        type="password"
        placeholder="Enter password"
        value={formData.password}
        onChange={(e) => handleChange('password', e.target.value)}
        error={submitted ? errors.password : ''}
      />
      <FloatLabelInput
        label="Company name"
        type="text"
        placeholder="Your company"
        value={formData.companyName}
        onChange={(e) => handleChange('companyName', e.target.value)}
      />
      <div className="mt-2">
        <RadioGroup
          groupLabel="Are you an Agency?*"
          options={AGENCY_OPTIONS}
          selected={isAgency}
          onChange={(val) => {
            setIsAgency(val);
            if (submitted) setErrors((prev) => ({ ...prev, agency: '' }));
          }}
        />
        {submitted && errors.agency && (
          <p className="text-[#E74C3C] text-[12px] mt-1">{errors.agency}</p>
        )}
      </div>
      <button
        className={`absolute bottom-0 left-0 right-0 h-[56px] text-white text-[15px] font-semibold flex items-center justify-center transition-colors ${
          isFormValid
            ? 'bg-[#6C4EF2] cursor-pointer hover:bg-[#5a3ee0]'
            : 'bg-[#C8C8C8] cursor-not-allowed'
        }`}
        onClick={handleSubmit}
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? (
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          'Create Account'
        )}
      </button>
    </div>
  );
};

export default RegisterPage;
