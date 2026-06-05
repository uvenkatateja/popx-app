import { useState } from 'react';
import PropTypes from 'prop-types';

const FloatLabelInput = ({ label, type = 'text', placeholder, value, onChange, error }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="relative mb-1">
      <label
        className={`absolute top-[-9px] left-3 bg-white px-1 text-[12px] font-medium z-10 ${
          error ? 'text-red-500' : 'text-[#6C4EF2]'
        }`}
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full h-[48px] border rounded-md pl-3.5 pr-[40px] text-[14px] text-[#333] outline-none placeholder:text-[#BBBBBB] font-sans ${
            error
              ? 'border-red-500 focus:border-red-500'
              : 'border-[#D0D0D0] focus:border-[#6C4EF2]'
          }`}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex="-1"
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </button>
        )}
      </div>
      {error && (
        <div className="text-red-500 text-[12px] mt-1 mb-2">{error}</div>
      )}
      {!error && <div className="mb-3" />}
    </div>
  );
};

FloatLabelInput.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.node,
};

export default FloatLabelInput;
