/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is the visitor chart component for the admin dashboard. It displays analytics data in a visual format, allowing administrators to monitor portfolio traffic and user engagement over time.
 *
 */
import { useEffect } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

import {
  UsersRound,
  Eye,
  TrendingUp,
  UserRound,
  RefreshCw,
  ChartNoAxesCombined
} from "lucide-react";

import {
  usePortfolio
} from "../../data/PortfolioData";

// Public page labels

const pageNames = {
  "/": "Home",
  "/about": "About",
  "/projects": "Projects",
  "/services": "Services",
  "/references": "References",
  "/contact": "Contact"
};

export default function VisitorChart() {

  // Retrieve centralized analytics data

  const {
    analytics,
    analyticsPeriod,
    setAnalyticsPeriod,
    fetchAnalytics,
    loading,
    errors
  } = usePortfolio();

  // Retrieve analytics when the period changes

  useEffect(() => {

    function refreshAnalytics() {

      fetchAnalytics(analyticsPeriod)
        .catch(() => {});
    }

    refreshAnalytics();

    // Automatically refresh every minute

    const interval = setInterval(() => {

      if (!document.hidden) {
        refreshAnalytics();
      }

    }, 60000);

    return () => clearInterval(interval);

  }, [analyticsPeriod, fetchAnalytics]);

  const isLoading = loading.analytics;

  const error = errors.analytics;

  const hasCurrentData =
    Number(analytics.period) ===
      Number(analyticsPeriod) &&
    analytics.daily.length > 0;

  const data = hasCurrentData
    ? analytics.daily
    : [];

  const hasTraffic =
    hasCurrentData &&
    analytics.totalViews > 0;

  // Statistics cards

  const statistics = [
    {
      label: "Total Visits",
      value: analytics.totalVisits,
      icon: UsersRound
    },
    {
      label: "Page Views",
      value: analytics.totalViews,
      icon: Eye
    },
    {
      label: "Unique Visitors",
      value: analytics.uniqueVisitors,
      icon: UserRound
    },
    {
      label: "Daily Average",
      value: analytics.dailyAverage,
      icon: TrendingUp
    }
  ];

  // Highest page view count

  const maximumViews = Math.max(
    1,
    ...analytics.popularPages.map(
      item => item.views
    )
  );

  function handleRefresh() {

    fetchAnalytics(analyticsPeriod)
      .catch(() => {});
  }

  return (

    <section className="admin-card p-4 sm:p-6">

      {/* Chart header */}

      <div className="
        flex flex-wrap items-center
        justify-between gap-4 mb-6
      ">

        <div>

          <h2 className="
            text-xl sm:text-2xl
            font-serif font-bold
          ">
            Portfolio Analytics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Monitor your portfolio traffic.
          </p>

        </div>

        <div className="
          flex items-center
          flex-wrap gap-2
        ">

          {/* Analytics period */}

          <select
            value={analyticsPeriod}
            onChange={(event) =>
              setAnalyticsPeriod(event.target.value)
            }
            className="btn-outline"
            aria-label="Analytics period"
          >

            <option value="7">
              Last 7 days
            </option>

            <option value="30">
              Last 30 days
            </option>

          </select>

          {/* Refresh button */}

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading}
            className="
              btn-outline
              flex items-center gap-2
            "
            aria-label="Refresh analytics"
          >

            <RefreshCw
              size={16}
              className={
                isLoading ? "animate-spin" : ""
              }
            />

            <span className="hidden sm:inline">
              Refresh
            </span>

          </button>

        </div>

      </div>

      {/* Error message */}

      {error && (

        <div
          role="alert"
          className="
            bg-red-50 border border-red-200
            text-red-700 rounded-xl
            p-4 mb-6 text-sm
          "
        >

          <p className="font-semibold">
            Unable to retrieve analytics.
          </p>

          <p className="mt-1">
            {error}
          </p>

          {hasCurrentData && (

            <p className="mt-2">
              Displaying the last successfully
              retrieved statistics.
            </p>

          )}

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading}
            className="
              mt-3 underline
              font-medium
            "
          >
            Try again
          </button>

        </div>

      )}

      {/* Statistics cards */}

      <div className="
        grid grid-cols-1
        min-[400px]:grid-cols-2
        xl:grid-cols-4
        gap-3 mb-7
      ">

        {statistics.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.label}
              className="
                bg-[#fff0f5]
                rounded-xl p-4
              "
            >

              <div className="flex items-center gap-2">

                <Icon
                  size={18}
                  className="text-[#b9446d]"
                />

                <p className="
                  text-sm text-[#986476]
                ">
                  {item.label}
                </p>

              </div>

              {isLoading && !hasCurrentData ? (

                <div className="
                  h-9 w-20 mt-3
                  rounded-lg
                  bg-pink-200
                  animate-pulse
                " />

              ) : (

                <p className="
                  text-3xl font-bold mt-3
                ">

                  {hasCurrentData
                    ? item.value.toLocaleString()
                    : "—"}

                </p>

              )}

            </div>

          );
        })}

      </div>

      {/* Chart loading state */}

      {!hasCurrentData && isLoading && (

        <div className="
          h-[280px] sm:h-[340px]
          flex items-center justify-center
          rounded-xl bg-[#fffafb]
        ">

          <div className="text-center">

            <RefreshCw
              size={30}
              className="
                animate-spin
                text-[#cf5b82]
                mx-auto
              "
            />

            <p className="
              text-sm text-[#986476] mt-3
            ">
              Retrieving portfolio analytics...
            </p>

          </div>

        </div>

      )}

      {/* Empty analytics state */}

      {hasCurrentData && !hasTraffic && (

        <div className="
          h-[280px] sm:h-[340px]
          flex flex-col items-center
          justify-center text-center
          rounded-xl bg-[#fffafb] p-6
        ">

          <ChartNoAxesCombined
            size={48}
            className="text-[#e58aa8]"
          />

          <h3 className="font-semibold mt-4">
            No visitor activity yet
          </h3>

          <p className="
            text-sm text-[#986476]
            mt-2 max-w-sm
          ">
            Visitor statistics will appear here
            when people start browsing your
            public portfolio.
          </p>

        </div>

      )}

      {/* Responsive analytics chart */}

      {hasTraffic && (

        <div className="
          w-full min-w-0
          h-[280px] sm:h-[340px]
        ">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: -15,
                bottom: 0
              }}
            >

              <defs>

                {/* Visits gradient */}

                <linearGradient
                  id="visitorGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="5%"
                    stopColor="#cf5b82"
                    stopOpacity={0.45}
                  />

                  <stop
                    offset="95%"
                    stopColor="#fce3eb"
                    stopOpacity={0.05}
                  />

                </linearGradient>

                {/* Page views gradient */}

                <linearGradient
                  id="viewsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="5%"
                    stopColor="#e9a5bb"
                    stopOpacity={0.35}
                  />

                  <stop
                    offset="95%"
                    stopColor="#fce3eb"
                    stopOpacity={0.05}
                  />

                </linearGradient>

              </defs>

              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke="#f2dce4"
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                minTickGap={15}
                tick={{
                  fill: "#986476",
                  fontSize: 12
                }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
                domain={[0, "auto"]}
                tick={{
                  fill: "#986476",
                  fontSize: 12
                }}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #edcbd6",
                  backgroundColor: "#ffffff"
                }}
              />

              <Legend />

              {/* Page views */}

              <Area
                type="monotone"
                dataKey="views"
                name="Page Views"
                stroke="#e9a5bb"
                strokeWidth={2}
                fill="url(#viewsGradient)"
                activeDot={{ r: 5 }}
              />

              {/* Visits */}

              <Area
                type="monotone"
                dataKey="visits"
                name="Visits"
                stroke="#cf5b82"
                strokeWidth={3}
                fill="url(#visitorGradient)"
                activeDot={{ r: 6 }}
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      )}

      {/* Most visited pages */}

      {hasTraffic && (

        <div className="
          border-t border-pink-100
          pt-6 mt-6
        ">

          <h3 className="
            font-semibold text-lg mb-1
          ">
            Most Visited Pages
          </h3>

          <p className="
            text-sm text-gray-500 mb-5
          ">
            Discover which pages receive
            the most attention.
          </p>

          <div className="space-y-5">

            {analytics.popularPages.map((item) => {

              const percentage =
                analytics.totalViews > 0
                  ? (
                      item.views /
                      analytics.totalViews
                    ) * 100
                  : 0;

              const barWidth =
                (item.views / maximumViews) * 100;

              return (

                <div key={item.page}>

                  <div className="
                    flex items-center
                    justify-between gap-3 mb-2
                  ">

                    <span className="
                      text-sm font-medium
                    ">

                      {pageNames[item.page]
                        || item.page}

                    </span>

                    <span className="
                      text-xs text-[#986476]
                    ">

                      {item.views.toLocaleString()} views

                      {" · "}

                      {percentage.toFixed(1)}%

                    </span>

                  </div>

                  <div className="
                    w-full h-2.5
                    bg-[#fff0f5]
                    rounded-full overflow-hidden
                  ">

                    <div
                      className="
                        h-full bg-[#cf5b82]
                        rounded-full
                        transition-all duration-500
                      "
                      style={{
                        width: `${barWidth}%`
                      }}
                    />

                  </div>

                </div>

              );
            })}

          </div>

        </div>

      )}

      {/* Analytics information */}

      <div className="
        flex flex-wrap items-center
        justify-between gap-2 mt-6
      ">

        <p className="
          text-xs text-[#986476]
        ">
          Public portfolio traffic · UTC dates
        </p>

        <div className="
          flex items-center gap-2
          text-xs text-[#986476]
        ">

          <span
            className={`
              w-2 h-2 rounded-full
              ${
                error
                  ? "bg-red-400"
                  : isLoading
                    ? "bg-amber-400 animate-pulse"
                    : hasCurrentData
                      ? "bg-green-500"
                      : "bg-gray-400"
              }
            `}
          />

          {error
            ? "Refresh failed"
            : isLoading
              ? "Updating..."
              : hasCurrentData
                ? "Refreshes every 60 seconds"
                : "Awaiting analytics"}

        </div>

      </div>

    </section>

  );
}