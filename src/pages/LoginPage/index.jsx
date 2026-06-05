import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatLabelInput from '../../components/FloatLabelInput';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants';

const checkEmailValid = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const isEnabled = checkEmailValid(email) && password.trim() !== '';

  const handleLogin = async () => {
    if (isEnabled && !isLoading) {
      setIsLoading(true);
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 800));
      login(email, password);
      setIsLoading(false);
      navigate(ROUTES.ACCOUNT);
    }
  };

  return (
    <div className="flex flex-col flex-1 px-6 pt-6">
      <button 
        onClick={() => navigate(-1)} 
        className="self-start mb-4 text-gray-500 hover:text-gray-800 transition-colors"
        aria-label="Go back"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      <h1 className="text-[26px] font-bold text-[#1A1A1A] leading-snug mb-2">
        Signin to your
        <br />
        PopX account
      </h1>
      <p className="text-[14px] text-[#888] mb-8">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>
      <FloatLabelInput
        label="Email Address"
        type="email"
        placeholder="Enter email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="mb-7">
        <FloatLabelInput
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        className={`w-full h-[50px] rounded-md text-[15px] font-semibold text-white flex items-center justify-center transition-colors ${
          isEnabled
            ? 'bg-[#6C4EF2] cursor-pointer hover:bg-[#5a3ee0]'
            : 'bg-[#C8C8C8] cursor-not-allowed'
        }`}
        onClick={handleLogin}
        disabled={!isEnabled || isLoading}
      >
        {isLoading ? (
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          'Login'
        )}
      </button>
    </div>
  );
};

export default LoginPage;
