/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the admin dashboard page component that provides an overview of the portfolio management sections. It displays summary cards for users, services, projects, and references, along with visitor analytics and quick management links. The component fetches data from the admin API and handles errors gracefully.

*/
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  BriefcaseBusiness,
  FolderOpen,
  Bookmark,
  ArrowUpRight,
  Flower2
} from "lucide-react";

import { adminApi } from "../../services/adminApi";
import VisitorChart from "../../components/admin/VisitorChart";

const sections = [
  {
    title: "Users",
    resource: "users",
    icon: Users,
    path: "/admin/users"
  },
  {
    title: "Services",
    resource: "services",
    icon: BriefcaseBusiness,
    path: "/admin/services"
  },
  {
    title: "Projects",
    resource: "projects",
    icon: FolderOpen,
    path: "/admin/projects"
  },
  {
    title: "References",
    resource: "references",
    icon: Bookmark,
    path: "/admin/references"
  }
];

export default function Dashboard() {

  const [counts, setCounts] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    async function loadCounts() {

      const results = await Promise.allSettled(
        sections.map((section) =>
          adminApi.getAll(section.resource)
        )
      );

      if (!active) return;

      const nextCounts = {};
      let failed = false;

      results.forEach((result, index) => {

        if (
          result.status === "fulfilled" &&
          Array.isArray(result.value)
        ) {

          nextCounts[sections[index].resource] =
            result.value.length;

        } else {

          failed = true;
        }
      });

      setCounts(nextCounts);

      if (failed) {
        setError(
          "Some dashboard statistics could not be loaded."
        );
      }
    }

    loadCounts();

    return () => {
      active = false;
    };

  }, []);

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Welcome banner */}

      <div className="
        relative overflow-hidden
        rounded-2xl
        bg-gradient-to-r
        from-[#fce3eb] to-[#fff8fb]
        border border-pink-100
        p-5 sm:p-8
      ">

        <Flower2
          size={180}
          strokeWidth={0.5}
          className="
            absolute -right-8 -bottom-12
            text-[#e6a0b9] opacity-30
            pointer-events-none
          "
        />

        <div className="relative">

          <p className="
            text-xs uppercase tracking-widest
            text-[#a34565] mb-3
          ">
            Portfolio Administration
          </p>

          <h1 className="
            font-serif font-bold
            text-3xl sm:text-4xl
          ">
            Admin Dashboard
          </h1>

          <div className="
            w-28 h-1 bg-[#e58aa8]
            rounded-full mt-4
          " />

          <p className="
            text-[#986476]
            mt-4 text-sm sm:text-base
            max-w-lg
          ">
            Welcome back! Manage your portfolio content
            and monitor your website activity.
          </p>

        </div>

      </div>

      {error && (
        <p
          role="alert"
          className="bg-red-50 text-red-600 rounded-lg p-3 text-sm"
        >
          {error}
        </p>
      )}

      {/* Summary cards */}

      <div className="
        grid grid-cols-1
        min-[400px]:grid-cols-2
        xl:grid-cols-4
        gap-4
      ">

        {sections.map((section) => {

          const Icon = section.icon;

          return (
            <Link
              key={section.resource}
              to={section.path}
              className="
                admin-card
                p-4 sm:p-6
                hover:shadow-md
                hover:-translate-y-1
                transition-all duration-300
              "
            >

              <div className="flex justify-between items-start">

                <div className="
                  bg-[#fce3eb] p-3
                  rounded-xl text-[#aa4165]
                ">
                  <Icon size={24} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-[#986476]"
                />

              </div>

              <h3 className="mt-5 font-semibold">
                {section.title}
              </h3>

              <p className="text-3xl sm:text-4xl font-bold mt-2">
                {counts[section.resource] ?? "—"}
              </p>

              <p className="text-xs sm:text-sm text-[#a05c76] mt-3">
                Manage {section.title.toLowerCase()}
              </p>

            </Link>
          );
        })}

      </div>

      {/* Visitor analytics */}

      <VisitorChart />

      {/* Quick management */}

      <section className="admin-card p-5 sm:p-7">

        <h2 className="text-2xl font-serif font-bold">
          Quick Management
        </h2>

        <p className="text-gray-500 text-sm mt-2 mb-6">
          Quickly access your portfolio management sections.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

          {sections.map((section) => {

            const Icon = section.icon;

            return (
              <Link
                key={section.resource}
                to={section.path}
                className="
                  flex items-center justify-between
                  border border-pink-100
                  rounded-xl p-4
                  hover:bg-[#fff0f5]
                  transition-colors
                "
              >

                <div className="flex items-center gap-3">

                  <Icon
                    size={20}
                    className="text-[#b9446d]"
                  />

                  <span>Manage {section.title}</span>

                </div>

                <ArrowUpRight
                  size={17}
                  className="text-[#986476]"
                />

              </Link>
            );
          })}

        </div>

      </section>

    </div>
  );
}
