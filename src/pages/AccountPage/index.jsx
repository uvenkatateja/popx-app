import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants';

const AccountPage = () => {
  const { user, updateUser, logout } = useAuth();
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const displayName = user?.fullName || 'User';
  const displayEmail = user?.email || 'user@example.com';
  const profileImage = user?.profileImage || 'https://i.pravatar.cc/80';

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUser({ profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Section A — Header */}
      <div className="px-5 py-5 bg-white">
        <h2 className="text-[18px] font-bold text-[#1A1A1A]">Account Settings</h2>
      </div>

      {/* Section B — Profile Card */}
      <div className="mx-4 p-4 bg-[#F2F2F2] rounded-xl flex items-center gap-4">
        <div 
          className="relative inline-block cursor-pointer hover:opacity-90 transition-opacity flex-shrink-0"
          onClick={() => fileInputRef.current?.click()}
        >
          <img
            src={profileImage}
            alt="Profile avatar"
            className="w-[72px] h-[72px] rounded-full object-cover border border-[#D0D0D0]"
          />
          <div className="absolute bottom-0 right-0 w-[24px] h-[24px] bg-[#6C4EF2] rounded-full flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <path d="M12 15.2A3.2 3.2 0 1 0 12 8.8a3.2 3.2 0 0 0 0 6.4z" />
              <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
            </svg>
          </div>
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            className="hidden" 
          />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[16px] font-bold text-[#1A1A1A] truncate" title={displayName}>
            {displayName}
          </span>
          <span className="text-[13px] text-[#888] mt-1 truncate" title={displayEmail}>
            {displayEmail}
          </span>
        </div>
      </div>

      {/* Section C — Bio text */}
      <div className="px-5 pt-5 text-[13px] text-[#555] leading-relaxed">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
        Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>

      {/* Section D — Dashed divider */}
      <div className="mt-5 border-t border-dashed border-[#D0D0D0]" />

      {/* Section E — Remaining area with Logout */}
      <div className="flex-1 bg-[#F7F7F7] flex flex-col justify-end px-5 pb-8">
        <button 
          onClick={handleLogout}
          className="w-full h-[48px] border border-[#E74C3C] text-[#E74C3C] rounded-md font-semibold text-[15px] hover:bg-[#E74C3C] hover:text-white transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Section F — Bottom dashed border */}
      <div className="border-b border-dashed border-[#D0D0D0]" />
    </div>
  );
};

export default AccountPage;
