/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the header component for the admin dashboard. It displays the current page title, a menu button for mobile view, and a profile button that shows the administrator's name and profile picture. The component uses React Router to determine the current page based on the URL path and retrieves profile information from the centralized portfolio data.
 *
 */import { Menu, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";
import { usePortfolio } from "../../data/PortfolioData";
import { useAuth } from "../../context/AuthContext";

const pageNames = {
  "/admin": "Dashboard",
  "/admin/users": "Users",
  "/admin/services": "Services",
  "/admin/projects": "Projects",
  "/admin/references": "References",
  "/admin/messages": "Messages"
};

export default function AdminHeader({ onMenuClick, onProfile }) {
  const { profile } = usePortfolio();
  const { user } = useAuth();
  const location = useLocation();

  const currentPage = pageNames[location.pathname] || "Administration";

  const profileName = `${user?.firstname || ""} ${user?.lastname || ""}`.trim() || "Administrator";

  const isPortfolioOwner = Boolean(user?.email && profile?.email && user.email.trim().toLowerCase() === profile.email.trim().toLowerCase());

  const profilePicture = isPortfolioOwner ? profile?.picture || "" : "";

  const initials = profileName.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join("").toUpperCase();

  return (
    <header className="sticky top-0 z-20 min-h-20 bg-white/95 backdrop-blur border-b border-pink-100 flex items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button type="button" onClick={onMenuClick} aria-label="Open navigation menu" className="lg:hidden p-2 rounded-lg hover:bg-pink-100">
          <Menu size={24} className="text-[#883b57]" />
        </button>

        <div className="min-w-0">
          <p className="hidden sm:block text-xs text-[#986476]">
            Administration
          </p>

          <h2 className="font-semibold text-lg truncate">
            {currentPage}
          </h2>
        </div>
      </div>

      <button type="button" onClick={onProfile} className="flex items-center gap-3 rounded-xl p-2 hover:bg-[#fff0f5] transition-colors min-w-0" aria-label="Edit portfolio profile">
        {profilePicture ? (
          <img src={profilePicture} alt={`${profileName}'s profile`} className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-pink-100" />
        ) : (
          <div className="w-11 h-11 rounded-full bg-[#f6c9d8] text-[#873650] flex items-center justify-center font-bold shrink-0">
            {initials}
          </div>
        )}

        <div className="hidden sm:block text-left min-w-0">
          <p className="font-semibold text-sm truncate max-w-40">
            {profileName}
          </p>

          <p className="text-xs text-[#986476]">
            Administrator
          </p>
        </div>

        <ChevronDown size={16} className="hidden sm:block text-[#986476]" />
      </button>
    </header>
  );
}