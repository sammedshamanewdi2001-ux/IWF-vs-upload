import { useState } from "react";
import { motion } from "framer-motion";



import {
  Activity,
  Clock,
  CheckCircle,
  BarChart3,
  TrendingUp,
  FileText,
  ShieldCheck,
  Clock3,
  Star,
  Download,
  Users,
} from "lucide-react";

import {
  LineChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip, 
  BarChart,
  Bar,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    title: "Success Rate",
    value: "94.2%",
    change: "+2.1% this week",
    icon: <TrendingUp size={20} />,
    color: "bg-gradient-to-br from-green-400 to-emerald-600",
  },
  {
    title: "Avg Response",
    value: "1.2s",
    change: "-0.3s improvement",
    icon: <Clock size={20} />,
    color: "bg-gradient-to-br from-blue-400 to-blue-600",
  },
  {
    title: "SLA Compliance",
    value: "97.5%",
    change: "+0.5% this month",
    icon: <CheckCircle size={20} />,
    color: "bg-gradient-to-br from-purple-400 to-pink-500",
  },
  {
    title: "Executions",
    value: "5",
    change: "Total tracked",
    icon: <BarChart3 size={20} />,
    color: "bg-gradient-to-br from-orange-400 to-red-500",
  },
];

const barData = [
  { day: "Mon", completed: 45, failed: 10 },
  { day: "Tue", completed: 52, failed: 12 },
  { day: "Wed", completed: 48, failed: 10 },
  { day: "Thu", completed: 60, failed: 15 },
  { day: "Fri", completed: 55, failed: 12 },
  { day: "Sat", completed: 38, failed: 8 },
  { day: "Sun", completed: 42, failed: 9 },
];

const lineData = [
  { time: "00:00", value: 900 },
  { time: "04:00", value: 700 },
  { time: "08:00", value: 1400 },
  { time: "12:00", value: 1800 },
  { time: "16:00", value: 1700 },
  { time: "20:00", value: 1200 },
  { time: "23:00", value: 950 },
];

const analyticsCards = [
  {
    title: "SLA Compliance",
    value: "7%",
    sub: "+5% vs last period",
    icon: ShieldCheck,
    iconBg: "bg-purple-600",
  },
  {
    title: "Avg Resolution",
    value: "2.1h",
    sub: "-0.4h vs last period",
    icon: Clock3,
    iconBg: "bg-blue-500",
  },
  {
    title: "Total Resolved",
    value: "1",
    sub: "+8 vs last period",
    icon: TrendingUp,
    iconBg: "bg-green-600",
  },
  {
    title: "Avg CSAT",
    value: "4.5 ★",
    sub: "+0.2 vs last period",
    icon: Star,
    iconBg: "bg-orange-500",
  },
];

const analyticsLine = [
  { name: "W1", value: 88 },
  { name: "W2", value: 91 },
  { name: "W3", value: 87 },
  { name: "W4", value: 95 },
  { name: "W5", value: 93 },
  { name: "W6", value: 98 },
];

const resolutionData = [
  { name: "Emily R.", value: 0.9, fill: "#8B5CF6" },
  { name: "Sarah J.", value: 1.8, fill: "#EC4899" },
  { name: "Michael", value: 3.2, fill: "#3B82F6" },
  { name: "James W.", value: 2.1, fill: "#10B981" },
  { name: "Alex T.", value: 4.0, fill: "#F59E0B" },
];

const ticketData = [
  { month: "Oct", low: 2, med: 12, high: 25 },
  { month: "Nov", low: 3, med: 18, high: 38 },
  { month: "Dec", low: 2, med: 10, high: 20 },
  { month: "Jan", low: 4, med: 25, high: 50 },
  { month: "Feb", low: 3, med: 15, high: 32 },
  { month: "Mar", low: 4, med: 22, high: 44 },
  { month: "Apr", low: 1, med: 6, high: 13 },
];

const pieData = [
  { name: "Done", value: 92 },
  { name: "Remaining", value: 8 },
];

const COLORS = ["#8B5CF6", "#E5E7EB"];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardHover = {
  whileHover: {
    y: -8,
    scale: 1.02,
    transition: { duration: 0.25 },
  },
};

export default function MonitoringAndAnalytics() {

  const [activeTab, setActiveTab] = useState("monitoring");
  const isDark = document.documentElement.classList.contains("dark");

  return (
    <div className="bg-white dark:bg-[#0F172A] min-h-screen text-black dark:text-white p-0 xl:p-0">
      
{/* HEADER */}
<motion.div
  variants={fadeUp}
  initial="hidden"
  animate="show"
  className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-10"
>

  {/* LEFT SIDE */}
<div className="flex flex-col">

  {/* TOP ROW */}
  <div className="flex items-center gap-4">

    {/* ICON */}
    <div className="w-[32px] flex justify-center pt-[2px]">

      {activeTab === "monitoring" ? (

        /* MONITORING ICON */
        <Activity
          className="w-7 h-7 text-[#A855F7]"
          strokeWidth={2.5}
        />

      ) : (

        /* ANALYTICS ICON */
        <div className="flex items-end gap-[3px] h-[32px]">
          <div className="w-[4px] h-6 bg-[#A855F7] rounded-full"></div>
          <div className="w-[4px] h-8 bg-[#A855F7] rounded-full"></div>
          <div className="w-[4px] h-4 bg-[#A855F7] rounded-full"></div>
        </div>

      )}

    </div>

    {/* HEADING */}
    <h1 className="text-[36px] leading-[40px] font-bold text-[#111827] dark:text-slate-100">
      {activeTab === "monitoring"
        ? "System Monitoring"
        : "Analytics"}
    </h1>

  </div>

  {/* SUBTITLE */}
  <div className="pl-[5px] mt-[10px]">
    <p className="text-[14px] text-[#9CA3AF] dark:text-slate-400 leading-[22px]">
      {activeTab === "monitoring"
        ? "Real-time performance metrics and workflow execution analytics"
        : "SLA tracking, resolution time metrics, and team performance comparison"}
    </p>
  </div>

</div>
 {/* BUTTONS */}
<div
  className="
    w-full xl:w-auto
    flex items-center
    justify-end
  "
>

  {/* OUTER CONTAINER */}
  <div
    className="
      flex items-center gap-[10px]
      bg-[#EEE7F8] dark:bg-[#0F172A]
      border border-[#D9CCF3] dark:border-[#1E293B]
      rounded-[30px]
      px-[12px]
      py-[12px]
      shadow-[0px_4px_20px_rgba(168,85,247,0.08)]
    "
  >

    {/* MONITORING */}
    <button
      onClick={() => setActiveTab("monitoring")}
      className={`
        min-w-[150px]
        h-[48px]
        rounded-[18px]
        text-[15px]
        font-[600]
        transition-all duration-300
        border dark:border-[#1E293B]
        ${
          activeTab === "monitoring"
            ? `
              bg-gradient-to-r
              from-[#3B82F6]
              to-[#4F46E5]
              text-white
              border-transparent
              shadow-[0px_8px_24px_rgba(79,70,229,0.35)]
            `
            : `
              bg-transparent
              text-[#9CA3AF] dark:text-slate-400
              border-[#A5B4FC]
              hover:bg-white
              hover:text-[#4F46E5]
              hover:border-[#818CF8]
              hover:shadow-[0px_4px_12px_rgba(99,102,241,0.15)]
            `
        }
      `}
    >
      Monitoring
    </button>

    {/* ANALYTICS */}
    <button
      onClick={() => setActiveTab("analytics")}
      className={`
        min-w-[150px]
        h-[48px]
        rounded-[18px]
        text-[15px]
        font-[600]
        transition-all duration-300
        border dark:border-[#1E293B]
        ${
          activeTab === "analytics"
            ? `
              bg-gradient-to-r
              from-[#3B82F6]
              to-[#4F46E5]
              text-white
              border-transparent
              shadow-[0px_8px_24px_rgba(79,70,229,0.35)]
            `
            : `
              bg-transparent
              text-[#9CA3AF] dark:text-slate-400
              border-[#A5B4FC]
              hover:bg-white
              hover:text-[#4F46E5]
              hover:border-[#818CF8]
              hover:shadow-[0px_4px_12px_rgba(99,102,241,0.15)]
            `
        }
      `}
    >
      Analytics
    </button>

  </div>
</div>
</motion.div>

{activeTab === "monitoring" && (
  <>
      {/* STAT CARDS */}
      <motion.div
  variants={stagger}
  initial="hidden"
  animate="show"
  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8"
>
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-card text-black dark:text-white rounded-2xl p-6 shadow-card flex justify-between items-center h-[120px]"
          >
            <div>
              <p className="text-sm text-gray-500">{item.title}</p>
              <h2 className="text-3xl font-bold">{item.value}</h2>
              <p className="text-sm text-green-500">{item.change}</p>
            </div>

            <div
               className={`w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-md ${item.color}`}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </motion.div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        
        {/* BAR CHART */}
<div className="
bg-white
dark:bg-[#0F172A]
border border-[#E9E5F6]
dark:border-[#1E293B]
rounded-[28px]
p-7
shadow-card
text-black
dark:text-white
">

  <h2 className="font-[700] text-[24px] mb-8 flex items-center gap-3 text-[#111827] dark:text-slate-100">
    <BarChart3 className="w-6 h-6 text-[#A855F7]" />
    Workflow Completions (7 Days)
  </h2>

  <ResponsiveContainer width="100%" height="78%">
    <BarChart
      data={barData}
      barGap={10}
      margin={{
        top: 10,
        right: 10,
        left: -20,
        bottom: 20,
      }}
    >

      {/* GRID */}
      <CartesianGrid
        strokeDasharray="4 4"
        vertical={true}
        stroke={isDark ? "#334155" : "#E5E7EB"}
      />

      {/* X AXIS */}
      <XAxis
        dataKey="day"
        tick={{
          fontSize: 18,
           fill:isDark ? "#94A3B8" : "#6B7280",
          fontWeight: 500,
        }}
        axisLine={false}
        tickLine={false}
      />

      {/* Y AXIS */}
      <YAxis
        tick={{
          fontSize: 16,
          fill:isDark ? "#94A3B8" : "#6B7280",
        }}
        axisLine={false}
        tickLine={false}
      />

      <Tooltip
        cursor={{ fill: "transparent" }}
        
contentStyle={{
backgroundColor:isDark ? "#111827" : "#fff",
border:isDark
? "1px solid #1E293B"
: "1px solid #E5E7EB",
borderRadius:"16px",
color:isDark ? "#fff" : "#111827"
}}
labelStyle={{
color:isDark ? "#fff" : "#111827"
}}
itemStyle={{
color:isDark ? "#fff" : "#111827"
}}

      />

      {/* GRADIENTS */}
      <defs>

        {/* COMPLETED */}
        <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0CCB4A" />
          <stop offset="100%" stopColor="#144d27" />
        </linearGradient>

        {/* FAILED */}
        <linearGradient id="failedGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E64DA0" />
          <stop offset="100%" stopColor="#440e2b" />
        </linearGradient>

      </defs>

      {/* BARS */}
      <Bar
        dataKey="completed"
        fill="url(#completedGradient)"
        radius={[8, 8, 0, 0]}
        barSize={36}
      />

      <Bar
        dataKey="failed"
        fill="url(#failedGradient)"
        radius={[8, 8, 0, 0]}
        barSize={36}
      />

    </BarChart>
  </ResponsiveContainer>

  {/* LEGEND */}
  <div className="flex items-center justify-center gap-12 mt-2">

    <div className="flex items-center gap-3">
      <div className="w-7 h-7 bg-[#05B63F]"></div>
      <p className="text-[18px] text-[#05B63F] font-medium">
        Completed
      </p>
    </div>

    <div className="flex items-center gap-3">
      <div className="w-7 h-7 bg-[#D92D8A]"></div>
      <p className="text-[18px] text-[#D92D8A] font-medium">
        Failed
      </p>
    </div>

  </div>
</div>
        {/* LINE CHART */}
        <div className="bg-white dark:bg-[#0F172A] rounded-[28px] p-7 border border-[#E9DDFB] shadow-sm text-black h-[420px]">
          <h2 className="font-[700] text-[24px] mb-8 flex items-center gap-3 text-[#111827] dark:text-slate-100">
  <TrendingUp className="w-5 h-5 text-purple-500" />
  Response Time (ms) – Today
</h2>

          <ResponsiveContainer width="100%" height="85%">
           <LineChart
  data={lineData}
  margin={{
    top: 10,
    right: 20,
    left: 0,
    bottom: 10,
  }}
>

  {/* GRID */}
  <CartesianGrid
  strokeDasharray="5 5"
  stroke={isDark ? "#334155" : "#E5E7EB"}
  vertical={true}
  />

  {/* X AXIS */}
  <XAxis
    dataKey="time"
    tick={{
      fontSize: 14,
       fill:isDark ? "#94A3B8" : "#6B7280",
      fontWeight: 500,
    }}
    axisLine={false}
    tickLine={false}
  />

  {/* Y AXIS */}
  <YAxis
    domain={[0, 2000]}
    ticks={[0, 500, 1000, 1500, 2000]}
    tickFormatter={(v) => `${v}ms`}
    tick={{
      fontSize: 14,
      fill:isDark ? "#94A3B8" : "#6B7280",
    }}
    axisLine={false}
    tickLine={false}
  />

  {/* TOOLTIP */}
  <Tooltip
contentStyle={{
backgroundColor:isDark ? "#111827" : "#fff",
border:isDark
? "1px solid #1E293B"
: "1px solid #E5E7EB",
borderRadius:"16px",
color:isDark ? "#fff" : "#111827"
}}
labelStyle={{
color:isDark ? "#fff" : "#111827"
}}
itemStyle={{
color:isDark ? "#fff" : "#111827"
}}
/>

  {/* AREA GRADIENT */}
  <defs>

   <linearGradient
  id="responseGradient"
  x1="0"
  y1="0"
  x2="0"
  y2="1"
>

  {/* TOP BLUE */}
  <stop
    offset="0%"
    stopColor="#60A5FA"
    stopOpacity={0.28}
  />

  {/* MIDDLE PURPLE */}
  <stop
    offset="45%"
    stopColor="#8B5CF6"
    stopOpacity={0.18}
  />

  {/* BOTTOM LIGHT */}
  <stop
    offset="100%"
    stopColor="#C4B5FD"
    stopOpacity={0.03}
  />

</linearGradient>

  </defs>

  {/* AREA */}
  <Area
    type="monotone"
    dataKey="value"
    stroke="none"
    fill="url(#responseGradient)"
  />

  {/* LINE */}
  <Line
    type="monotone"
    dataKey="value"
    stroke="#8B5CF6"
    strokeWidth={4}
    dot={false}
    activeDot={{
      r: 7,
      fill: "#8B5CF6",
      stroke: "#7C3AED",
      strokeWidth: 3,
    }}
    style={{
      filter: `
        drop-shadow(0px 0px 10px rgba(96,165,250,0.30))
drop-shadow(0px 10px 24px rgba(114, 54, 219, 0.22))
      `,
    }}
  />

</LineChart>
              
          </ResponsiveContainer>
        </div>
      </div>

      {/* STATUS OVERVIEW */}
      <div className="bg-white
dark:bg-[#0F172A]
border border-[#E9E5F6]
dark:border-[#1E293B]
dark:text-white rounded-2xl p-6 shadow-card text-black mb-8">
      <h2 className="font-semibold mb-6 flex items-center gap-2">
  <Activity className="w-5 h-5 text-purple-500" />
  Workflow Status Overview
</h2>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-6">
          <StatusCard title="Active" value="3" color="bg-gradient-to-r from-green-300 to-emerald-500" />
<StatusCard title="Inactive" value="1" color="bg-gradient-to-r from-gray-300 to-gray-500" />
<StatusCard title="Failed" value="1" color="bg-gradient-to-r from-red-300 to-pink-500" />
<StatusCard title="Total" value="5" color="bg-gradient-to-r from-purple-300 to-purple-500" />
        </div>
      </div>

      {/* RECENT LOGS */}
      <div className="bg-white
dark:bg-[#0F172A]
border border-[#E9E5F6]
dark:border-[#1E293B]
dark:text-white rounded-2xl p-6 shadow-card text-black">
        <h2 className="font-semibold mb-6 flex items-center gap-2">
  <FileText className="w-5 h-5 text-purple-500" />
  Recent Execution Logs
</h2>

        <div className="space-y-4">
          <LogItem
            title="Auto-Assign Critical Tickets"
            desc="Executed successfully in 1.2s"
            color="text-green-600"
          />
          <LogItem
            title="SLA Breach Alert"
            desc="Execution time exceeded threshold (2.5s)"
            color="text-orange-600"
          />
          <LogItem
            title="Daily Digest Report"
            desc="Report sent to 15 recipients"
            color="text-green-600"
          />
          <LogItem
            title="Team Performance Analytics"
            desc="Data collection completed for 23 members"
            color="text-blue-600"
          />
          <LogItem
            title="Ticket Auto-Close"
            desc="Closed 7 resolved tickets older than 7 days"
            color="text-green-600"
          />
        </div>
        
      </div>
     </>
)}

{activeTab === "analytics" && (
  <div className="mt-2 text-black dark:text-white">

    {/* STAT CARDS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
      {analyticsCards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="bg-white dark:bg-[#0F172A]
  border border-[#E5E7EB] dark:border-[#1E293B]
            rounded-2xl h-[168px] p-5 flex flex-col justify-between"
          >
            <div
              className={`w-12 h-12 rounded-xl ${card.iconBg}
              flex items-center justify-center`}
            >
              <Icon className="text-white  w-5 h-5" />
            </div>

            <div>
              <h2 className="text-[22px] font-bold text-[#111827] dark:text-slate-100">
                {card.value}
              </h2>

              <p className="text-[#4B5563] dark:text-slate-400 font-medium text-[15px]">
                {card.title}
              </p>

              <p className="text-[#16A34A] text-sm font-semibold mt-1">
                ↑ {card.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>

    {/* DAYS */}
    <div className="flex justify-end mb-6">
      <div className="flex items-center gap-3">
        <div className="bg-white dark:bg-[#0F172A]
border border-[#D4D4D4]
dark:border-[#1E293B] rounded-full p-1 flex items-center gap-2">
          <button className="px-5 py-2 rounded-full text-black dark:text-white font-semibold text-sm">
            7d
          </button>

          <button className="px-5 py-2 rounded-full bg-[#3B82F6] text-white font-semibold text-sm">
            30d
          </button>

          <button className="px-5 py-2 rounded-full text-black dark:text-white font-semibold text-sm">
            90d
          </button>
        </div>

        <button
className="
h-[38px]
px-5
rounded-full
bg-white
dark:bg-[#111827]
border border-[#3B82F6]
dark:border-[#1E293B]
flex items-center gap-2
font-semibold
text-black dark:text-white
"
>
  <Download className="w-4 h-4" />
          Export
        </button>
      </div>
    </div>

    {/* SLA + OVERALL */}
<div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6 mb-6">

  {/* SLA */}
  <div
  className="
    bg-white
    dark:bg-[#0F172A]
    border border-[#E9E5F6]
    dark:border-[#1E293B]
    rounded-[28px]
    p-8
  "
>
    {/* TITLE */}
    <h2 className="text-[24px] font-[700] text-[#111827] dark:text-slate-100">
      SLA Compliance Trend
    </h2>

    <p className="text-[#7C8596] dark:text-slate-400 text-[16px] mt-2 mb-8">
      Weekly SLA compliance % — target: 90%
    </p>

    <ResponsiveContainer width="100%" height={360}>
  <LineChart
    data={analyticsLine}
    margin={{
      top: 20,
      right: 10,
      left: 10,
      bottom: 10,
    }}
  >

    {/* SHADOW + AREA */}
    <defs>

      {/* MAIN AREA */}
      <linearGradient id="slaGradient" x1="0" y1="0" x2="0" y2="1">
        <stop
          offset="0%"
          stopColor="#8B5CF6"
          stopOpacity={0.28}
        />

        <stop
          offset="55%"
          stopColor="#8B5CF6"
          stopOpacity={0.12}
        />

        <stop
          offset="100%"
          stopColor="#8B5CF6"
          stopOpacity={0.03}
        />
      </linearGradient>

    </defs>

    {/* GRID */}
    <CartesianGrid
      strokeDasharray="5 5"
      vertical={false}
      stroke={isDark ? "#334155" : "#E5E7EB"}
    />

    {/* X AXIS */}
    <XAxis
      dataKey="name"
      tick={{
         fill:isDark ? "#94A3B8" : "#6B7280",
        fontSize: 18,
        fontWeight: 500,
      }}
      axisLine={false}
      tickLine={false}
    />

    {/* Y AXIS */}
    <YAxis
      domain={[75, 100]}
      ticks={[75, 82, 89, 100]}
      tick={{
        fill:isDark ? "#94A3B8" : "#6B7280",
        fontSize: 16,
      }}
      axisLine={false}
      tickLine={false}
    />

    {/* TOOLTIP */}
   <Tooltip
contentStyle={{
backgroundColor:isDark ? "#111827" : "#fff",
border:isDark
? "1px solid #1E293B"
: "1px solid #E5E7EB",
borderRadius:"16px",
color:isDark ? "#fff" : "#111827"
}}
labelStyle={{
color:isDark ? "#fff" : "#111827"
}}
itemStyle={{
color:isDark ? "#fff" : "#111827"
}}
/>

    {/* RED TARGET DOTTED LINE */}
    <Line
      type="linear"
      dataKey={() => 90}
      stroke="#EF4444"
      strokeDasharray="6 6"
      dot={false}
      strokeWidth={2.5}
    />
    
    {/* MAIN PURPLE GRAPH */}
<Line
  type="monotone"
  dataKey="value"
  stroke="#8B5CF6"
  strokeWidth={5}

  style={{
    filter: "drop-shadow(0px 8px 12px rgba(108, 88, 156, 0.28))",
  }}

  dot={{
    r: 6,
    fill: "#A78BFA",
    stroke: "#A78BFA",
    strokeWidth: 3,
  }}

  activeDot={{
    r: 8,
    fill: "#8B5CF6",
    stroke: "#a89ecf",
    strokeWidth: 4,
  }}
/>
  </LineChart>
</ResponsiveContainer>
   {/* TARGET LABEL */}
<div className="relative">

  <p
    className="
      absolute
      right-[18px]
      top-[-215px]
      text-[#EF4444]
      text-[14px]
      font-medium
    "
  >
    Target 90%
  </p>

</div>
</div>

  {/* OVERALL SLA */}
  <div className="bg-white dark:bg-[#0F172A] border border-[#E9E5F6] dark:border-[#1E293B] rounded-[28px] p-8 flex flex-col">

    {/* TOP */}
    <div className="text-center">

      <h2 className="text-[24px] font-[700] text-[#111827] dark:text-slate-100">
        Overall SLA
      </h2>

      <p className="text-[#7C8596] dark:text-slate-400 text-[16px] mt-2">
        Current period
      </p>

    </div>

    {/* DONUT */}
    <div className="flex justify-center mt-6 mb-8">

      <div className="relative w-[300px] h-[300px]">

        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              innerRadius={90}
              outerRadius={120}
              dataKey="value"
              stroke="none"
            >
              <Cell fill="#8B5CF6" />
              <Cell fill={isDark ? "#1E293B" : "#ECEAF3"} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* CENTER TEXT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <h1 className="text-[56px] leading-none font-[700] text-[#9333EA]">
            92%
          </h1>

          <p className="text-[#6B7280] dark:text-slate-400 text-[18px] mt-2">
            compliance
          </p>

        </div>

      </div>

    </div>

    {/* BOTTOM DETAILS */}
    <div className="space-y-5 mt-auto">

      {/* TARGET */}
      <div className="flex items-center justify-between">

        <p className="text-[#6B7280] dark:text-slate-400 text-[18px]">
          Target
        </p>

        <p className="text-[#111827] dark:text-slate-100 text-[18px] font-[700]">
          90%
        </p>

      </div>

      {/* STATUS */}
      <div className="flex items-center justify-between">

        <p className="text-[#6B7280] dark:text-slate-400 text-[18px]">
          Status
        </p>

        <div className="flex items-center gap-2 text-[#16A34A]">

          <CheckCircle className="w-5 h-5 fill-[#16A34A] text-white" />

          <p className="text-[18px] font-[700]">
            Above target
          </p>

        </div>

      </div>

    </div>

  </div>

</div>
    
   {/* AVG + TICKET */}
<div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">

  {/* AVG */}
  <div className="bg-white dark:bg-[#0F172A] border border-[#E9E5F6] dark:border-[#1E293B] rounded-[28px] p-8">

    <h2 className="text-[24px] font-[700] text-[#111827] dark:text-slate-100">
      Avg Resolution Time
    </h2>

    <p className="text-[#6B7280] dark:text-slate-400 text-[16px] mt-2 mb-8">
      Hours per agent — lower is better
    </p>

    <ResponsiveContainer width="100%" height={340}>
      <BarChart
        data={resolutionData}
        layout="vertical"
        margin={{
          top: 10,
          right: 10,
          left: 30,
          bottom: 20,
        }}
      >

        <CartesianGrid
          strokeDasharray="5 5"
          horizontal={false}
          stroke={isDark ? "#334155" : "#E5E7EB"}
        />

        <XAxis
          type="number"
          domain={[0, 4]}
          ticks={[0,1,2,3,4]}
          tickFormatter={(v) => `${v}h`}
          tick={{
             fill:isDark ? "#94A3B8" : "#6B7280",
            fontSize: 16,
          }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          type="category"
          dataKey="name"
          tick={{
            fill:isDark ? "#94A3B8" : "#6B7280",
            fontSize: 18,
          }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
contentStyle={{
backgroundColor:isDark ? "#111827" : "#fff",
border:isDark
? "1px solid #1E293B"
: "1px solid #E5E7EB",
borderRadius:"16px",
color:isDark ? "#fff" : "#111827"
}}
labelStyle={{
color:isDark ? "#fff" : "#111827"
}}
itemStyle={{
color:isDark ? "#fff" : "#111827"
}}
/>

        <defs>

          <linearGradient id="purpleBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>

          <linearGradient id="pinkBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>

          <linearGradient id="blueBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <linearGradient id="greenBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          <linearGradient id="orangeBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

        </defs>

        <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={32}>
          <Cell fill="url(#purpleBar)" />
          <Cell fill="url(#pinkBar)" />
          <Cell fill="url(#blueBar)" />
          <Cell fill="url(#greenBar)" />
          <Cell fill="url(#orangeBar)" />
        </Bar>

      </BarChart>
    </ResponsiveContainer>

  </div>

  {/* TICKET */}
  <div className="bg-white dark:bg-[#0F172A] border border-[#E9E5F6] dark:border-[#1E293B] rounded-[28px] p-8">

    <h2 className="text-[24px] font-[700] text-[#111827] dark:text-slate-100">
      Ticket Volume by Priority
    </h2>

    <p className="text-[#6B7280] dark:text-slate-400 text-[16px] mt-2 mb-8">
      Monthly breakdown
    </p>

    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={ticketData} barGap={8}>

        <CartesianGrid
          strokeDasharray="5 5"
          vertical={false}
          stroke={isDark ? "#334155" : "#E5E7EB"}
        />

        <XAxis
          dataKey="month"
          tick={{
             fill:isDark ? "#94A3B8" : "#6B7280",
            fontSize: 16,
          }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          tick={{
            fill:isDark ? "#94A3B8" : "#6B7280",
            fontSize: 16,
          }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
contentStyle={{
backgroundColor:isDark ? "#111827" : "#fff",
border:isDark
? "1px solid #1E293B"
: "1px solid #E5E7EB",
borderRadius:"16px",
color:isDark ? "#fff" : "#111827"
}}
labelStyle={{
color:isDark ? "#fff" : "#111827"
}}
itemStyle={{
color:isDark ? "#fff" : "#111827"
}}
/>

        <Bar dataKey="low" fill="#3B82F6" radius={[5,5,0,0]} />
        <Bar dataKey="med" fill="#F59E0B" radius={[5,5,0,0]} />
        <Bar dataKey="high" fill="#10B981" radius={[5,5,0,0]} />

      </BarChart>
    </ResponsiveContainer>

  </div>

</div>
    {/* TEAM TABLE */}
<div className="bg-[#FFFFFFCC] dark:bg-[#0F172A]
  border border-[#E9E5F6] dark:border-[#1E293B] rounded-[28px] overflow-hidden">

  {/* HEADER */}
  <div className="px-3 py-3 border-b border-[#EFEAFE]
dark:border-[#1E293B] flex items-center gap-2">

    <Users className="w-7 h-7 text-[#2563EB]" />

    <h2 className="text-[24px] font-[700] text-[#111827] dark:text-slate-100">
      Team Comparison
    </h2>

  </div>

  {/* TABLE */}
  <div className="overflow-x-hidden">

    <table className="w-full min-w-[1100px]">

      <thead>
        <tr className="bg-[#FAFAFC] dark:bg-[#111827] text-left">

          <th className="px-6 py-3 text-[14px] tracking-[1px] text-[#6B7280] dark:text-slate-400">
            AGENT
          </th>

          <th className="px-3 py-3 text-[14px] tracking-[1px] text-[#6B7280] dark:text-slate-400">
            TICKETS RESOLVED
          </th>

          <th className="px-3 py-3 text-[14px] tracking-[1px] text-[#6B7280] dark:text-slate-400">
            AVG RESOLUTION
          </th>

          <th className="px-3 py-3 text-[14px] tracking-[1px] text-[#6B7280] dark:text-slate-400">
            CSAT SCORE
          </th>

          <th className="px-3 py-3 text-[14px] tracking-[1px] text-[#6B7280] dark:text-slate-400">
            PERFORMANCE
          </th>

        </tr>
      </thead>

      <tbody>

        {[
          {
            rank: "🏆",
            name: "Emily R.",
            tickets: 14,
            progress: "w-[90%]",
            avg: "0.9h",
            avgColor: "text-[#16A34A]",
            csat: "4.9",
            badge: "Excellent",
            badgeClass: "bg-[#EAF8EE] text-[#16A34A]",
          },
          {
            rank: "🥈",
            name: "Sarah J.",
            tickets: 12,
            progress: "w-[75%]",
            avg: "1.8h",
            avgColor: "text-[#16A34A]",
            csat: "4.8",
            badge: "Excellent",
            badgeClass: "bg-[#EAF8EE] text-[#16A34A]",
          },
          {
            rank: "🥉",
            name: "Michael C.",
            tickets: 9,
            progress: "w-[58%]",
            avg: "3.2h",
            avgColor: "text-[#EF4444]",
            csat: "4.5",
            badge: "Good",
            badgeClass: "bg-[#EEF4FF] text-[#2563EB]",
          },
          {
            rank: "4",
            name: "James W.",
            tickets: 7,
            progress: "w-[42%]",
            avg: "2.1h",
            avgColor: "text-[#EA580C]",
            csat: "4.3",
            badge: "Average",
            badgeClass: "bg-[#FEF6E7] text-[#D97706]",
          },
          {
            rank: "5",
            name: "Alex T.",
            tickets: 5,
            progress: "w-[28%]",
            avg: "4h",
            avgColor: "text-[#EF4444]",
            csat: "4.1",
            badge: "Average",
            badgeClass: "bg-[#FEF6E7] text-[#D97706]",
          },
        ].map((item, index) => (

          <tr
            key={index}
            className="border-t border-[#F1EDF9] dark:border-[#1E293B]"
          >

            {/* AGENT */}
            <td className="px-4 py-2">

              <div className="flex items-center gap-5">

                <span className="text-[20px] font-semibold text-[#9CA3AF] dark:text-slate-400">
                  {item.rank}
                </span>

                <span className="text-[16px] font-[700] text-[#111827] dark:text-slate-100">
                  {item.name}
                </span>

              </div>

            </td>

            {/* TICKETS */}
            <td className="px-4 py-5">

              <div>
                <p className="text-[18px] font-[700] text-[#111827] dark:text-slate-100">
                  {item.tickets}
                </p>

                <div className="w-[145px] h-[10px] rounded-full bg-[#ECECF1] mt-4 overflow-hidden">

                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] ${item.progress}`}
                  ></div>

                </div>

              </div>

            </td>

            {/* AVG */}
            <td className={`px-6 py-9 text-[18px] font-[700] ${item.avgColor}`}>
              {item.avg}
            </td>

            {/* CSAT */}
            <td className="px-6 py-9">

              <div className="flex items-center gap-2">

                <span className="text-[#FBBF24] text-[24px]">
                  ★
                </span>

                <span className="text-[18px] font-[700] text-[#111827] dark:text-slate-100">
                  {item.csat}
                </span>

              </div>

            </td>

            {/* PERFORMANCE */}
            <td className="px-6 py-9">

              <span
                className={`px-5 py-2 rounded-full text-[16px] font-[700] ${item.badgeClass}`}
              >
                {item.badge}
              </span>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>

</div>     

  </div>
)}
      
      </div>


  );
}

function StatusCard({ title, value, color }) {
  return (
    <div
      className={`
        rounded-2xl
        p-6
        h-[94px]
        flex flex-col justify-center
        text-white
        border border-white/30
        shadow-[0px_6px_18px_rgba(0,0,0,0.18)]
        backdrop-blur-md
        ${color}
      `}
    >
      <p className="text-sm opacity-90 font-medium tracking-wide">
        {title}
      </p>

      <h2 className="text-2xl font-bold mt-1">
        {value}
      </h2>
    </div>
  );
}
function LogItem({ title, desc, color }) {

  const dotColor =
    color === "text-green-600"
      ? "bg-[#0CCB4A]"
      : color === "text-orange-600"
      ? "bg-[#FF6B00]"
      : "bg-[#3B82F6]";

  return (
    <div
      className="
        flex items-center justify-between
bg-[#F8F8FB]
dark:bg-[#111827]
border border-[#F0F0F4]
dark:border-[#1E293B]

        rounded-[24px]
        px-4 py-4
      "
    >

      {/* LEFT */}
      <div className="flex items-start gap-2">

        {/* DOT */}
        <div
          className={`mt-[5px] w-[10px] h-[10px] rounded-full ${dotColor}`}
        ></div>

        {/* TEXT */}
        <div>
          <p className="text-[18px] font-[500] text-[#111827] dark:text-slate-100">
            {title}
          </p>

          <p className={`text-[15px] mt-1 font-[300] ${color}`}>
            {desc}
          </p>
        </div>

      </div>

      {/* TIME */}
      <div className="flex items-center gap-2 text-[#A0A7B5] dark:text-slate-400">

        <Clock className="w-5 h-5" />

        <span className="text-[16px] font-[500]">
          {title === "Auto-Assign Critical Tickets"
            ? "50m ago"
            : title === "SLA Breach Alert"
            ? "53m ago"
            : "1h ago"}
        </span>

      </div>

    </div>    
  );
}