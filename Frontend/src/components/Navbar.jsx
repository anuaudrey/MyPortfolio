/*
 * Author: Audrey Anulegeh
 * lastly modified: 3 October 2026
 *
 * Description:
 * This is a reusable navbar component that provides navigation links to different sections of the portfolio.
 * It is designed to be responsive, with a mobile-friendly menu that can be toggled on smaller screens.
 * The component uses React Router for navigation and Framer Motion for smooth animations.
 * 
 * Image/Icons credits:
 * Logo: Created by Audrey Anulegeh
 */import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LogIn, LogOut } from "lucide-react";
import { usePortfolio } from "../data/PortfolioData";
import { useAuth } from "../context/AuthContext";
import Logo from "../assets/images/logo.png";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { navigation, profile, loading } = usePortfolio();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setIsMenuOpen(false);
    navigate("/", { replace: true });
  }

  function renderAuthButton() {
    return user ? (
      <button type="button" onClick={handleLogout} className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#b68f86] px-4 py-2 text-sm font-medium text-[#b68f86] transition-colors hover:bg-[#ead8d4]">
        <LogOut size={16} />
        Sign Out
      </button>
    ) : (
      <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#b68f86] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#a67b72]">
        <LogIn size={16} />
        Sign In
      </Link>
    );
  }

  return (
    <header className="z-20 border-b border-[#ded7d0]/70 bg-[#f7f4f0]/95 backdrop-blur sticky top-0 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 lg:px-8">
        <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 shrink-0">
          <div>
            <img src={Logo} alt="Logo" className="w-20 h-auto rounded-full" />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-[#292624]">
              {loading.profile ? "Loading..." : profile.name || "My Portfolio"}
            </p>

            <p className="text-[10px] uppercase tracking-[0.15em] text-[#8b817a]">
              {profile.title}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navigation.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path === "/"} className={({ isActive }) => `block whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${isActive ? "bg-[#ead8d4] text-[#292624]" : "text-[#77716b] hover:text-[#292624]"}`}>
              {item.label}
            </NavLink>
          ))}

          <div className="ml-2">
            {renderAuthButton()}
          </div>
        </nav>

        <button type="button" aria-label="Toggle navigation menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(previous => !previous)} className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 xl:hidden">
          <span className="h-px w-5 bg-[#292624]" />
          <span className="h-px w-5 bg-[#292624]" />
          <span className="h-px w-5 bg-[#292624]" />
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-[#ded7d0] xl:hidden">
            <div className="flex flex-col gap-1 px-6 py-4">
              {navigation.map(item => (
                <NavLink key={item.path} to={item.path} end={item.path === "/"} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `rounded-full px-4 py-3 text-sm transition-colors ${isActive ? "bg-[#ead8d4] text-[#292624]" : "text-[#77716b] hover:bg-[#ead8d4]/50 hover:text-[#292624]"}`}>
                  {item.label}
                </NavLink>
              ))}

              <div className="mt-3 border-t border-[#ded7d0] pt-4">
                {renderAuthButton()}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;