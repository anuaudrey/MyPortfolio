/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the layout component for the admin dashboard. It provides a consistent structure for all admin pages, including a sidebar for navigation, a header with the current page title and profile access, and a main content area where different admin pages are rendered. The component also manages state for sidebar collapse, mobile menu visibility, and profile panel visibility.
 */
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import ProfilePanel from "./ProfilePanel";

import portfolioData from "../../data/PortfolioData";

import "../../styles/admin.css";

const defaultProfile = {
  name: portfolioData.personal?.name || "Administrator",
  email: portfolioData.personal?.email || "",
  title: "Software Engineering",
  about: "",
  mission: "",
  picture: ""
};

function getSavedProfile() {

  try {

    const savedProfile =
      localStorage.getItem("portfolioProfile");

    return savedProfile
      ? { ...defaultProfile, ...JSON.parse(savedProfile) }
      : defaultProfile;

  } catch {

    return defaultProfile;
  }
}

export default function AdminLayout() {

  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  const [profile, setProfile] = useState(getSavedProfile);

  function handleProfileOpen() {

    setMobileOpen(false);
    setProfileOpen(true);
  }

  function handleProfileSave(updatedProfile) {

    localStorage.setItem(
      "portfolioProfile",
      JSON.stringify(updatedProfile)
    );

    setProfile(updatedProfile);
  }

  function handleLogout() {

    // Authentication will be implemented later.

    setMobileOpen(false);
    setProfileOpen(false);

    navigate("/");
  }

  return (
    <div className="admin-layout flex min-h-screen">

      {/* Desktop sidebar */}

      <div className="hidden lg:block shrink-0">

        <div className="sticky top-0 h-dvh">

          <AdminSidebar
            collapsed={collapsed}
            onToggle={() => setCollapsed(!collapsed)}
            onProfile={handleProfileOpen}
            onLogout={handleLogout}
          />

        </div>

      </div>

      {/* Mobile sidebar */}

      <Dialog.Root
        open={mobileOpen}
        onOpenChange={setMobileOpen}
      >

        <Dialog.Portal>

          <Dialog.Overlay className="
            fixed inset-0 bg-black/40
            z-40 lg:hidden
          " />

          <Dialog.Content className="
            admin-dialog
            fixed top-0 left-0 bottom-0
            z-50 lg:hidden
            outline-none
          ">

            <Dialog.Title className="sr-only">
              Admin Navigation
            </Dialog.Title>

            <Dialog.Description className="sr-only">
              Navigate between portfolio administration pages.
            </Dialog.Description>

            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >

              <AdminSidebar
                mobile={true}
                collapsed={false}
                onClose={() => setMobileOpen(false)}
                onProfile={handleProfileOpen}
                onLogout={handleLogout}
              />

            </motion.div>

          </Dialog.Content>

        </Dialog.Portal>

      </Dialog.Root>

      {/* Main admin content */}

      <div className="flex-1 min-w-0 flex flex-col">

        <AdminHeader
          onMenuClick={() => setMobileOpen(true)}
          onProfile={handleProfileOpen}
        />

        <main className="
          flex-1 min-w-0
          w-full max-w-[1600px]
          mx-auto
          p-4 sm:p-6 lg:p-8
        ">

          <Outlet />

        </main>

      </div>

      {/* Shared profile panel */}

      <ProfilePanel
        open={profileOpen}
        onOpenChange={setProfileOpen}
        profile={profile}
        onSave={handleProfileSave}
      />

    </div>
  );
}
