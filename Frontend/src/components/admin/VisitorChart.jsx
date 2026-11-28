
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import {
  UsersRound,
  Eye,
  TrendingUp
} from "lucide-react";

// Sample data until analytics is connected.

const weeklyData = [
  { day: "Mon", visits: 21, views: 42 },
  { day: "Tue", visits: 32, views: 64 },
  { day: "Wed", visits: 28, views: 56 },
  { day: "Thu", visits: 42, views: 84 },
  { day: "Fri", visits: 35, views: 70 },
  { day: "Sat", visits: 39, views: 78 },
  { day: "Sun", visits: 51, views: 102 }
];

const monthlyData = [
  { day: "Week 1", visits: 90, views: 180 },
  { day: "Week 2", visits: 112, views: 224 },
  { day: "Week 3", visits: 105, views: 210 },
  { day: "Week 4", visits: 138, views: 276 }
];

export default function VisitorChart() {

  const [period, setPeriod] = useState("7");

  const data =
    period === "7" ? weeklyData : monthlyData;

  const totalVisits = data.reduce(
    (total, item) => total + item.visits,
    0
  );

  const totalViews = data.reduce(
    (total, item) => total + item.views,
    0
  );

  const statistics = [
    {
      label: "Total Visits",
      value: totalVisits,
      icon: UsersRound
    },
    {
      label: "Page Views",
      value: totalViews,
      icon: Eye
    },
    {
      label: "Daily Average",
      value: Math.round(totalVisits / Number(period)),
      icon: TrendingUp
    }
  ];

  return (
    <section className="admin-card p-4 sm:p-6">

      {/* Chart header */}

      <div className="
        flex flex-wrap items-center
        justify-between gap-4 mb-6
      ">

        <div>

          <h2 className="text-xl sm:text-2xl font-serif font-bold">
            Portfolio Analytics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Monitor your portfolio traffic.
          </p>

        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="btn-outline"
          aria-label="Analytics period"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
        </select>

      </div>

      {/* Statistics */}

      <div className="
        grid grid-cols-1
        sm:grid-cols-3
        gap-3 mb-7
      ">

        {statistics.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="bg-[#fff0f5] rounded-xl p-4"
            >

              <div className="flex items-center gap-2">

                <Icon
                  size={18}
                  className="text-[#b9446d]"
                />

                <p className="text-sm text-[#986476]">
                  {item.label}
                </p>

              </div>

              <p className="text-3xl font-bold mt-3">
                {item.value}
              </p>

            </div>
          );
        })}

      </div>

      {/* Responsive chart */}

      <div className="w-full min-w-0 h-[280px] sm:h-[340px]">

        <ResponsiveContainer width="100%" height="100%">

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

              <linearGradient
                id="visitorGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#e58aa8"
                  stopOpacity={0.5}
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
              tick={{
                fill: "#986476",
                fontSize: 12
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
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

      <p className="text-xs text-[#986476] mt-4">
        Sample analytics data — visitor tracking is not connected yet.
      </p>

    </section>
  );
}
