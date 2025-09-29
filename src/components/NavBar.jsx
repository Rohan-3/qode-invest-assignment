import { NavLink } from "react-router-dom";
import homeIcon from "../assets/home.svg";
import portfolioIcon from "../assets/portfolio.svg";
import Logo from "../assets/logo.svg";

const navbarConfig = [
  { label: "Home", path: "/home", icon: homeIcon, className: "" },
  { label: "Portfolio", path: "/portfolio", icon: portfolioIcon, className: "" },
];

export default function NavBar() {
  return (
    <div className="bg-white border-r-2 border-gray-300 shadow-xl flex flex-col">
      <div className="hidden md:flex justify-left py-4">
        <img src={Logo} className="w-28 md:w-32" alt="Logo"/>
      </div>

      <nav className="hidden md:flex flex-col text-gray-800 h-screen w-55">
        {navbarConfig.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 py-3 px-6 
                ${!item.disableHover ? "hover:bg-gray-200" : ""}
                ${isActive ? "text-black font-bold" : "text-gray-700"} 
                ${item.className}`
            }
          >
            {item.icon && (
              <img src={item.icon} alt={item.label} className="w-5 h-5" />
            )}
            <span className="px-2">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <nav className="fixed bottom-0 left-0 w-full flex justify-around bg-white border-t-2 border-gray-300 shadow-inner md:hidden md:w-0">
        {navbarConfig.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center py-2 
                ${isActive ? "text-black font-bold" : "text-gray-700"}`
            }
          >
            {item.icon && (
              <img src={item.icon} alt={item.label} className="w-6 h-6" />
            )}
            <span className="text-xs">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
