"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  monthlyEnquiriesData,
  monthlyRevenueData,
  categoryDistributionData,
} from "@/data/adminDashboard";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#103B25] text-white p-2.5 rounded-xl shadow-xl text-xs font-sans border border-[#C5B99F]/30">
        <p className="font-semibold text-[#C5B99F]">{label}</p>
        {payload.map((item, index) => (
          <p key={index} className="text-[11px] mt-0.5">
            {item.name}: <span className="font-bold">{item.value}</span>
            {item.unit || ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. Monthly Enquiries Trend - Line Chart (7 cols) */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#E9E1D2] shadow-xs">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base sm:text-lg font-sans font-bold text-[#103B25]">
              Monthly Corporate Enquiries
            </h3>
            <p className="text-xs text-[#77766D] font-sans">
              Total customer enquiries vs converted corporate orders
            </p>
          </div>
          <span className="text-[11px] font-semibold text-[#103B25] bg-[#F8F3E9] px-3 py-1 rounded-full border border-[#E9E1D2]">
            H2 2026
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyEnquiriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F8F3E9" />
              <XAxis dataKey="month" stroke="#77766D" fontSize={11} tickLine={false} />
              <YAxis stroke="#77766D" fontSize={11} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} />
              <Line
                type="monotone"
                dataKey="enquiries"
                name="Total Enquiries"
                stroke="#103B25"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#103B25" }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="converted"
                name="Converted Orders"
                stroke="#C5B99F"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={{ r: 3, fill: "#C5B99F" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Category Distribution - Donut Chart (5 cols) */}
      <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#E9E1D2] shadow-xs flex flex-col justify-between">
        <div className="mb-4">
          <h3 className="text-base sm:text-lg font-sans font-bold text-[#103B25]">
            Product Category Share
          </h3>
          <p className="text-xs text-[#77766D] font-sans">
            Distribution across corporate gifting catalog
          </p>
        </div>

        <div className="h-56 sm:h-64 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {categoryDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F8F3E9]">
          {categoryDistributionData.map((cat) => (
            <div key={cat.name} className="flex items-center gap-2 text-[11px] text-[#77766D]">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
              <span className="truncate">{cat.name}: <strong>{cat.value}%</strong></span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Monthly Revenue (Demo Trend) - Bar Chart (Full Width) */}
      <div className="lg:col-span-12 bg-white rounded-3xl p-6 border border-[#E9E1D2] shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-sans font-bold text-[#103B25]">
              Gross Corporate Volume (₹ Lakhs)
            </h3>
            <p className="text-xs text-[#77766D] font-sans">
              Simulated demonstration volume across major clients
            </p>
          </div>
          <span className="text-[10px] text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full font-medium">
            Demo Visualization Only
          </span>
        </div>

        <div className="h-56 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F8F3E9" />
              <XAxis dataKey="month" stroke="#77766D" fontSize={11} tickLine={false} />
              <YAxis stroke="#77766D" fontSize={11} tickLine={false} unit="L" />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="revenue"
                name="Volume (₹ Lakhs)"
                fill="#174F32"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
