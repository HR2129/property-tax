
const NavbarTime = ({ lastLogin, lastLogout }) => {
  return (
    <div className="hidden md:flex flex-col items-end text-blue-900 text-sm select-none">
      <div>
        <strong>Last Login: </strong>
        <span>{lastLogin}</span>
      </div>
      <div>
        <strong>Last Logout: </strong>
        <span>{lastLogout}</span>
      </div>
    </div>
  );
};

export default NavbarTime;
