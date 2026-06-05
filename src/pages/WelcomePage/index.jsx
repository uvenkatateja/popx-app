import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1 bg-[#F7F8FA]">
      <div className="flex-1" />
      <div className="bg-white px-6 pb-12">
        <h1 className="text-[28px] font-bold text-[#1A1A1A] mb-3">
          Welcome to PopX
        </h1>
        <p className="text-[15px] text-[#888] leading-relaxed mb-8">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
        <button
          className="w-full h-[50px] bg-[#6C4EF2] text-white text-[15px] font-semibold rounded-md mb-3 cursor-pointer"
          onClick={() => navigate(ROUTES.REGISTER)}
        >
          Create Account
        </button>
        <button
          className="w-full h-[50px] bg-[#EDE9FF] text-[#1A1A1A] text-[15px] font-semibold rounded-md cursor-pointer"
          onClick={() => navigate(ROUTES.LOGIN)}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
