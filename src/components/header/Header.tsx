import React from "react";
import logo from "../../assets/logo/logo1.png";
import notification from "../../assets/notification.png";
import image from "../../assets/avatar.png";

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white shadow-sm px-6 py-1.5 flex justify-between items-center z-50 sticky">
      <div className="flex items-center gap-3">
        <img src={logo} alt="My Guruji" />
      </div>
      <div className="flex items-center gap-4">
        <img src={notification} alt="Notifications" />
        <div className="flex items-center gap-3">
          <img src={image} alt="User" />
        </div>
      </div>
    </header>
  );
};

export default Header;
