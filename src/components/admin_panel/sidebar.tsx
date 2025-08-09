import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Warehouse, // Could be used for Courses/Curriculum, or general school info
  Menu,
  X,
  UserRound,
  LogOut,
  Backpack, // Good for Dashboard (student/enrollment focus)
  Users, // For Student Management, User Management
  FileText, // For Application Management, Reports
  BookOpen, // For Courses, Subjects
  DollarSign, // For Financials
  Settings, // For Settings
  ClipboardList, // For Reports, Application Review
  Wallet, // Another option for Financials
  GraduationCap, // Another option for Students, Courses
  FolderDot, // For Documents or specific records
  PencilRuler // For Settings or specific configurations
} from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null); // State to manage which sub-menu is open
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Backpack,
      path: "/admin/dashboard",
    },
    {
      id: "student-management",
      label: "Student Management",
      icon: Users,
      children: [
        {
          id: "all-students",
          label: "All Students",
          path: "/admin/students",
        },
        {
          id: "application-review-student",
          label: "Application reviews",
          path: "/admin/application/reviews",
        },
        {
          id: "manage-records",
          label: "Manage Records",
          path: "/admin/students/records",
        },
      ],
    },
    {
      id: "course-curriculum",
      label: "Course & Curriculum",
      icon: BookOpen,
      children: [
        {
          id: "courses-programs",
          label: "Manage Course",
          path: "/admin/courses-programs/courses",
        },
        {
          id: "subjects",
          label: "Subjects",
          path: "/admin/courses-programs/subjects",
        },
        {
          id: "sections-classes",
          label: "Sections & Classes",
          path: "/admin/courses-programs/sections",
        },
        {
          id: "school-years",
          label: "School Years/Semesters",
          path: "/admin/courses-programs/school-years",
        },
      ],
    },
    {
      id: "financials",
      label: "Financials",
      icon: DollarSign,
      children: [
        {
          id: "manage-fees",
          label: "Manage Fees",
          path: "/admin/financials/fees",
        },
        {
          id: "payment-history",
          label: "Payment History",
          path: "/admin/financials/payments",
        },
        {
          id: "outstanding-balances",
          label: "Outstanding Balances",
          path: "/admin/financials/balances",
        },
        {
          id: "generate-receipts",
          label: "Generate Receipts",
          path: "/admin/financials/receipts",
        },
      ],
    },
    {
      id: "reports-analytics",
      label: "Reports & Analytics",
      icon: ClipboardList,
      children: [
        {
          id: "enrollment-reports",
          label: "Enrollment Reports",
          path: "/admin/reports/enrollment",
        },
        {
          id: "application-reports",
          label: "Application Reports",
          path: "/admin/reports/applications",
        },
        {
          id: "financial-reports",
          label: "Financial Reports",
          path: "/admin/reports/financial",
        },
        {
          id: "custom-reports",
          label: "Custom Reports",
          path: "/admin/reports/custom",
        },
      ],
    },
    {
      id: "users-roles",
      label: "Users & Roles",
      icon: UserRound, // Using UserRound for main category, will differentiate with sub-items
      children: [
        {
          id: "add-students",
          label: "Add Students",
          path: "/admin/users/add-students",
        },
        {
          id: "admin-users",
          label: "Admin Users",
          path: "/admin/users/admin-users",
        },
        {
          id: "roles-permissions",
          label: "Roles & Permissions",
          path: "/admin/roles",
        },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      children: [
        {
          id: "general-settings",
          label: "General Settings",
          path: "/admin/settings/general",
        },
        {
          id: "email-templates",
          label: "Email Templates",
          path: "/admin/settings/email",
        },
        {
          id: "system-config",
          label: "System Configuration",
          path: "/admin/settings/config",
        },
      ],
    },
  ];

  // Back item
  const backItem = {
    id: "logout", // Changed id to 'logout' for clarity
    label: "Log out",
    icon: LogOut,
    path: "/", // Assuming '/' is your logout or home page
  };
  const user = {
    id: 1,
    label: "User", // This should probably be dynamic based on the logged-in user
    icon: UserRound,
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handleNavigation = (item) => {
    if (item.path) {
      navigate(item.path);
      closeSidebar(); // Close sidebar on navigation
    } else if (item.action) {
      item.action();
      closeSidebar();
    }
  };

  const toggleSubMenu = (id) => {
    setOpenSubMenu(openSubMenu === id ? null : id);
  };

  // Navigation items in sidebar
  const renderNavItems = () => {
    const items = [];

    for (let i = 0; i < navItems.length; i++) {
      const item = navItems[i];
      const IconComponent = item.icon;
      const isActive = location.pathname === item.path; // For main items without children
      const hasActiveChild = item.children && item.children.some(child => location.pathname === child.path);


      // Main navigation item
      items.push(
        <li key={item.id}>
          <div
            className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
              isActive || hasActiveChild
                ? "bg-blue-50 text-blue-600"
                : "hover:bg-gray-100 text-gray-800"
            }`}
            onClick={() => {
              if (item.path) {
                handleNavigation(item);
              } else if (item.children) {
                toggleSubMenu(item.id);
              }
            }}
          >
            <IconComponent
              className={`h-5 w-5 mr-3 ${
                isActive || hasActiveChild ? "text-blue-600" : "text-gray-600"
              }`}
            />
            <span>{item.label}</span>
            {item.children && (
              <svg
                className={`ml-auto h-4 w-4 transform transition-transform duration-200 ${
                  openSubMenu === item.id ? "rotate-90" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            )}
          </div>

          {/* Render sub-items if available and expanded */}
          {item.children && openSubMenu === item.id && (
            <ul className="ml-8 mt-1 space-y-1">
              {item.children.map((child) => {
                const isChildActive = location.pathname === child.path;
                return (
                  <li key={child.id}>
                    <div
                      className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors ${
                        isChildActive
                          ? "bg-blue-50 text-blue-600 font-medium"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                      onClick={() => handleNavigation(child)}
                    >
                      {/* Optional: Add a small dot or dash icon for sub-items */}
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full mr-3"></span>
                      <span>{child.label}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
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
            <h5 className="poppins-bold text-3xl text-blue-500">ECGL <span className="poppins-semibold text-lg ml-2">ADMIN</span> </h5>
          </div>

          <ul className="space-y-1 flex-1">{renderNavItems()}</ul>

          <div className="mt-auto pt-4 border-t border-gray-200"> {/* Changed this border from bottom to top to separate from user info */}
            <ul className="space-y-1">
              <li
                className="flex items-center p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => handleNavigation(backItem)}
              >
                <LogOut className="h-5 w-5 mr-3 text-gray-600" /> {/* Removed `to` prop from icon */}
                <span className="text-gray-800">{backItem.label}</span>
              </li>
            </ul>
          </div>
          <div className="mt-2 pt-4 border-t border-gray-200 user-bar"> {/* Added some top margin here */}
            <div className="space-y-1 mx-2 flex items-center">
              <UserRound className="h-5 w-5 mr-3 text-blue-600" /> {/* Removed `to` prop from icon */}
              <span className="text-blue-500 poppins-regulartext-lg">
                <span className="text-black font-light">{user.label}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;