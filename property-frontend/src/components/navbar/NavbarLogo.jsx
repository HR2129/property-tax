import React from "react";

const NavbarLogo = ({ src }) => (
  <div className="flex items-center space-x-2 cursor-pointer select-none">
    <img src={src} alt="Logo" className="h-10 w-auto rounded-md shadow-md" />
    {/* <span className="text-2xl font-bold text-blue-700 select-none">CFC Dept</span> */}
  </div>
);

export default NavbarLogo;
