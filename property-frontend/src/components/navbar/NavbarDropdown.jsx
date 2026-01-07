import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";


const NavbarDropdown = ({ title, children }) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className="text-blue-900 font-semibold cursor-pointer flex items-center gap-1
                   hover:text-blue-700
                   focus:outline-none focus:ring-none
                   select-none"
                aria-haspopup="menu"
            >
                {title}
                {/* Down arrow icon */}
                <svg
                    className="w-3 h-3 stroke-current"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white/90 backdrop-blur-md cursor-pointer border border-blue-200 shadow-lg">
                {children}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};


const NavbarDropdownItem = ({
  as: Component = Link,
  to,
  onClick,
  children,
  ...props
}) => {
  return (
    <DropdownMenuItem asChild>
      <Component
        to={to}
        onClick={onClick}
        {...props}
        className="block w-full px-3 py-2 text-blue-900 rounded
                   hover:bg-blue-100 hover:text-blue-700
                   transition-colors cursor-pointer"
      >
        {children}
      </Component>
    </DropdownMenuItem>
  );
};



export { NavbarDropdown, NavbarDropdownItem };
