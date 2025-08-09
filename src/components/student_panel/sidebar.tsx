import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {

  NotebookPen,
  Warehouse,
  Menu,
  X,
  UserRound,
  LogOut,
  Backpack
} from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: "enrollment",
      label: "Enrollment",
      icon: Backpack,
      path: "/student/enrollment",
    },
    {
      id: "accountabilities",
      label: "Accountabilities",
      icon: Warehouse,
      path: "/admissions/accountabilities",
    },
  ];

  // Back item
  const backItem = {
    id: "back",
    label: "Log out",
    icon: LogOut,
    path: "/",
  };
  const user = 
  {
    id: 1,
    label: "User",
    icon: UserRound
  }
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handleNavigation = (item) => {
    if (item.path) {
      navigate(item.path);
    } else if (item.action) {
      item.action();
    }
    closeSidebar();
  };

  // Navigation items in sidebar
  const renderNavItems = () => {
    const items = [];

    for (let i = 0; i < navItems.length; i++) {
      const item = navItems[i];
      const IconComponent = item.icon;
      const isActive = location.pathname === item.path;

      items.push(
        <li
          key={item.id}
          className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors
            ${
              isActive
                ? "bg-blue-50 text-blue-600"
                : "hover:bg-gray-100 text-gray-800"
            }`}
          onClick={() => handleNavigation(item)}
        >
          <IconComponent
            className={`h-5 w-5 mr-3 ${
              isActive ? "text-blue-600" : "text-gray-600"
            }`}
          />
          <span>{item.label}</span>
        </li>
      );
    }

    return items;
  };

  return (
    <div className="fixed">
      {/* Menu Button */}
      <button
        onClick={toggleSidebar}
        className={`lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md transition-opacity duration-300 ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        aria-label="Toggle menu"
      >
        <Menu className="h-6 w-6 text-gray-600" />
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 w-80 max-w-[19rem] bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:transform-none ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Close button for mobile */}
        <button
          onClick={closeSidebar}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100"
          aria-label="Close menu"
        >
          <X className="h-6 w-6 text-gray-600" />
        </button>

        <div className="min-h-screen p-4 overflow-y-auto flex flex-col">
          <div className="mb-6 p-4 border-b border-gray-200">
            <h5 className="poppins-bold text-3xl text-blue-500">
              ECGL{" "}
            </h5>
          </div>

          <ul className="space-y-1 flex-1">{renderNavItems()}</ul>

          <div className="mt-auto pt-4 border-gray-200">
            <ul className="space-y-1">
              <li
                className="flex items-center p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => handleNavigation(backItem)}
              >
                <LogOut className="h-5 w-5 mr-3 text-gray-600" to="/" />
                <span className="text-gray-800">{backItem.label}</span>
              </li>
            </ul>
            
          </div>
          <div className="mt-auto pt-4 border-t border-gray-200 user-bar">

            <div className="space-y-1 mx-2 flex items-center">
                <UserRound className="h-5 w-5 mr-3 text-blue-600    " to="/" />
                <span className="text-blue-500 poppins-semibold text-lg">Hello! <span className="text-black font-light">{user.label}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
