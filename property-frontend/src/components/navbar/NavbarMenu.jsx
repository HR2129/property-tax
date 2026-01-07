import { Link } from "react-router-dom";
import { NavbarDropdown, NavbarDropdownItem } from "./NavbarDropdown";

const normalizePath = (path) => {
  if (!path) return "/";
  let clean = path.replace(/^(\.\.\/)+/, "").replace(/^(\.\/)+/, "");
  return clean.startsWith("/") ? clean : "/" + clean;
};

const NavbarMenu = ({ menuItems }) => {
  return (
    <ul className="hidden md:flex space-x-8">
      {/* Home */}
      <li>
        <Link
          to="/HomePage/Dashboard"
          className="text-blue-900 font-semibold hover:text-blue-700 transition-colors"
        >
          Home
        </Link>
      </li>

      {menuItems.map((menu) => (
        <li key={menu.MENUID}>
          {menu.children.length > 0 ? (
            <NavbarDropdown title={menu.MENUTITLE}>
              {menu.children.map((subMenu) => (
                <NavbarDropdownItem
                  key={subMenu.MENUID}
                  as={Link}
                  to={normalizePath(subMenu.PAGEPATH)}
                  onClick={() => {
    console.log("🧭 Navbar click:", {
      title: subMenu.MENUTITLE,
      rawPath: subMenu.PAGEPATH,
      finalPath: normalizePath(subMenu.PAGEPATH),
    });
  }}
                >
                  {subMenu.MENUTITLE}
                </NavbarDropdownItem>
              ))}
            </NavbarDropdown>
          ) : (
            <Link
              to={normalizePath(menu.PAGEPATH)}
              className="text-blue-900 font-semibold hover:text-blue-700 transition-colors"
            >
              {menu.MENUTITLE}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
};

export default NavbarMenu;
