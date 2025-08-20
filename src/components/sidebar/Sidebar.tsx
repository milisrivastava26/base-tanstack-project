import { GoChecklist } from "react-icons/go";
import { RiHome5Line, RiBook2Line } from "react-icons/ri";
import { TbLogout } from "react-icons/tb";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowRight, MdOutlineTopic } from "react-icons/md";
import { HiOutlineClipboardList } from "react-icons/hi";
import { FaRegUser } from "react-icons/fa";
import { LuCalendarClock } from "react-icons/lu";
import { PiUsersThreeLight } from "react-icons/pi";

interface SidebarProps {
  expanded: boolean;
}

interface NavItem {
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: <RiHome5Line size={26} />, path: "/" },
  { label: "Manage Course Plan", icon: <GoChecklist size={26} />, path: "/manage-course-plan" },
  { label: "Manage Question Bank", icon: <RiBook2Line size={26} />, path: "/manage-question-bank" },
  { label: "Manage Assessment", icon: <HiOutlineClipboardList size={26} />, path: "/manage-assessment" },
  { label: "Manage Question", icon: <MdOutlineTopic size={26} />, path: "/manage-question" },
  { label: "Manage Candidate", icon: <FaRegUser size={26} />, path: "/manage-candidate" },
  { label: "Scheduled Exams", icon: <LuCalendarClock size={26} />, path: "/scheduled-exams" },
  {
    label: "Master",
    icon: <PiUsersThreeLight size={20} />,
    children: [
      { label: "Manage Program", path: "/manage-program" },
      { label: "Manage Course", path: "/manage-course" },
      { label: "Manage Batch", path: "/manage-batch" },
      { label: "Manage CLO", path: "/manage-clo" },
      { label: "Manage Question Type", path: "/manage-question-type" },
      { label: "Manage Subject", path: "/manage-subject" },
    ],
  },
];

const Sidebar = ({ expanded }: SidebarProps) => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const renderNavItem = (item: NavItem) => {
    const isActive = location.pathname === item.path;
    const isOpen = openMenus.includes(item.label);

    if (item.children) {
      return (
        <div key={item.label}>
          <div
            onClick={() => toggleMenu(item.label)}
            className={`flex items-center justify-between gap-x-4 cursor-pointer min-h-[40px] ${
              !expanded ? "justify-center" : "px-4"
            } ${isOpen ? "bg-[#6c54a4] text-white rounded-2xl" : "text-gray-600 hover:text-[#6c54a4]"}`}
          >
            <div className="flex items-center gap-x-4">
              <span className="text-lg">{item.icon}</span>
              {expanded && <span className="text-sm">{item.label}</span>}
            </div>
            {expanded &&
              (isOpen ? (
                <MdKeyboardArrowDown size={20} />
              ) : (
                <MdKeyboardArrowRight size={20} />
              ))}
          </div>
          {isOpen && expanded && (
            <div className="ml-10 my-4 flex flex-col gap-y-4">
              {item.children.map((child) => {
                const isChildActive = location.pathname === child.path;
                return (
                  <Link
                    to={child.path!}
                    key={child.label}
                    className={`text-sm py-1 rounded-lg px-2 ${
                      isChildActive
                        ? "bg-[#e7e0f6] text-[#6c54a4]"
                        : "text-gray-600 hover:text-[#6c54a4]"
                    }`}
                  >
                    {child.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        to={item.path || "/"}
        key={item.label}
        className={`flex items-center gap-x-4 ${
          !expanded ? "justify-center" : "px-4"
        } min-h-[40px] cursor-pointer
        ${isActive ? "bg-[#6c54a4] text-white rounded-2xl" : "text-gray-600 hover:text-[#6c54a4]"}`}
      >
        <span className="text-lg">{item.icon}</span>
        {expanded && <span className="text-sm whitespace-nowrap">{item.label}</span>}
      </Link>
    );
  };

  return (
    <div className="w-full flex flex-col h-[calc(100vh-72px)] px-2 shadow-sm border-r border-r-gray-300">
      {/* Scrollable menu */}
      <div className={`pt-5 flex flex-col gap-y-4 flex-1 ${expanded ? "pr-2 overflow-y-auto custom-scrollbar" : ""}`}>
        {navItems.map(renderNavItem)}
      </div>

      {/* Fixed Logout at bottom */}
      <div
        className={`mb-4 flex items-center gap-x-4 ${
          !expanded ? "justify-center" : "px-4"
        } min-h-[40px] cursor-pointer text-red-700 bg-red-100 hover:bg-red-700 hover:text-white transition-colors duration-200 rounded-3xl`}
      >
        <span className="text-lg">
          <TbLogout />
        </span>
        {expanded && <span className="text-sm whitespace-nowrap">Logout</span>}
      </div>
    </div>
  );
};

export default Sidebar;
