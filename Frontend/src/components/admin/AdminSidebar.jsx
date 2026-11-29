/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *  This is the sidebar component for the admin dashboard. It provides navigation links to different sections of the admin panel, including Dashboard, Users, Services, Projects, References, and Messages. The sidebar also includes buttons for accessing the profile panel and logging out. The component supports both collapsed and expanded states, as well as a mobile view with a close button.
 */
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  FolderOpen,
  Bookmark,
  CircleUserRound,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Flower2,
  X,
  Mail
} from "lucide-react";

import Logo from "../../assets/images/logo.png";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users
  },
  {
    name: "Services",
    path: "/admin/services",
    icon: BriefcaseBusiness
  },
  {
    name: "Projects",
    path: "/admin/projects",
    icon: FolderOpen
  },
  {
    name: "References",
    path: "/admin/references",
    icon: Bookmark
  },
  { label: "Messages", path: "/admin/messages", icon: Mail }
];

export default function AdminSidebar({
  collapsed,
  onToggle,
  onProfile,
  onLogout,
  onClose,
  mobile = false
}) {

  const showLabels = mobile || !collapsed;

  const itemClass =
    "flex items-center gap-3 px-3 py-3 rounded-xl " +
    "transition-colors whitespace-nowrap";

  return (
    <aside
      className={`
        admin-sidebar
        h-full flex flex-col
        bg-gradient-to-b
        from-[#fff0f5] to-[#fce3eb]
        border-r border-pink-200
        overflow-y-auto overflow-x-hidden
        transition-[width] duration-300 ease-in-out
        ${showLabels ? "w-64" : "w-20"}
      `}
    >

      {/* Logo and sidebar controls */}

      <div className="p-4">

        <div className="flex items-center justify-between mb-6">

          <img
            src={Logo}
            alt="Portfolio logo"
            className="w-12 h-12 rounded-full object-contain shrink-0"
          />

          {showLabels && (
            <button
              onClick={mobile ? onClose : onToggle}
              className="p-2 rounded-lg hover:bg-pink-200/50"
              aria-label={mobile ? "Close menu" : "Collapse sidebar"}
            >
              {mobile
                ? <X size={20} />
                : <PanelLeftClose size={20} />
              }
            </button>
          )}

        </div>

        {showLabels ? (
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold">
              MyPortfolio
            </h2>

            <p className="text-sm text-[#986476]">
              Administration Panel
            </p>
          </div>
        ) : (
          <button
            onClick={onToggle}
            aria-label="Expand sidebar"
            className="w-full flex justify-center p-2 mb-4 rounded-lg hover:bg-pink-200/50"
          >
            <PanelLeftOpen size={22} />
          </button>
        )}

        <div className="border-b border-pink-200 mb-5" />

        {showLabels && (
          <p className="text-xs uppercase tracking-widest text-[#986476] mb-4 px-3">
            Management
          </p>
        )}

        {/* Navigation links */}

        <nav className="space-y-2">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin"}
                onClick={onClose}
                title={item.name}
                aria-label={item.name}
                className={({ isActive }) =>
                  `${itemClass}
                  ${!showLabels ? "justify-center" : ""}
                  ${
                    isActive
                      ? "bg-[#f5b9cd] text-[#812c4a] font-semibold"
                      : "text-[#53313e] hover:bg-[#fbd4e1]"
                  }`
                }
              >
                <Icon size={21} className="shrink-0" />

                {showLabels && <span>{item.name}</span>}

              </NavLink>
            );
          })}

        </nav>

      </div>

      {/* Bottom section */}

      <div className="mt-auto p-4">

        {showLabels && (
          <div className="text-center text-[#cf7998] py-8">
            <Flower2
              size={55}
              strokeWidth={1}
              className="mx-auto"
            />

            <p className="text-xs mt-3">
              Made with love ♡
            </p>
          </div>
        )}

        <div className="border-t border-pink-200 pt-4 space-y-2">

          <button
            onClick={onProfile}
            title="My Profile"
            aria-label="My Profile"
            className={`
              ${itemClass}
              w-full text-[#73374c] hover:bg-[#fbd4e1]
              ${!showLabels ? "justify-center" : ""}
            `}
          >
            <CircleUserRound size={21} className="shrink-0" />

            {showLabels && <span>My Profile</span>}
          </button>

          <button
            onClick={onLogout}
            title="Logout"
            aria-label="Logout"
            className={`
              ${itemClass}
              w-full text-red-600 hover:bg-red-100
              ${!showLabels ? "justify-center" : ""}
            `}
          >
            <LogOut size={21} className="shrink-0" />

            {showLabels && <span>Logout</span>}
          </button>

        </div>

      </div>

    </aside>
  );
}
