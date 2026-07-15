import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Workflow,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Brain,
  AlertTriangle,
  Lightbulb,
  Ticket,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  ArrowRight,
} from "lucide-react";

const configuredApiUrl = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:8000";
const API_BASE_URL = /^https?:\/\//.test(configuredApiUrl) ? configuredApiUrl.replace(/\/api\/?$/, "") : "http://localhost:8000";

const emptyDashboard = {
  topCards: {
    activeWorkflows: {
      title: "Active Workflows",
      value: "-",
      change: "",
      trend: "up",
      color: "text-green-500",
      iconBg: "bg-blue-500",
      icon: "Workflow",
    },
    completedToday: {
      title: "Completed Today",
      value: "-",
      change: "",
      trend: "up",
      color: "text-green-500",
      iconBg: "bg-green-500",
      icon: "CheckCircle",
    },
    failedWorkflows: {
      title: "Failed Workflows",
      value: "-",
      change: "",
      trend: "down",
      color: "text-red-500",
      iconBg: "bg-pink-500",
      icon: "AlertCircle",
    },
    workflowExecutions: {
      title: "Workflow Executions",
      value: "-",
      change: "",
      trend: "up",
      color: "text-green-500",
      iconBg: "bg-gradient-to-r from-pink-500 to-purple-500",
      icon: "TrendingUp",
    },
  },
  chartData: {
    labels: [],
    values: [],
    peakValue: null,
    peakIndex: null,
  },
  activeWorkflows: [],
  ticketOverview: {
    cards: [
      { title: "Total Tickets", value: "-", color: "bg-gradient-to-b from-blue-500 via-blue-600 to-gray-700" },
      { title: "Open", value: "-", color: "bg-gradient-to-b from-green-400 via-green-500 to-gray-700" },
      { title: "In Progress", value: "-", color: "bg-gradient-to-b from-orange-400 via-orange-500 to-gray-700" },
      { title: "Critical Open", value: "-", color: "bg-gradient-to-b from-red-500 via-red-600 to-gray-800" },
    ],
  },
  insights: [],
  activities: [],
};

const iconMap = {
  Workflow: <Workflow size={18} strokeWidth={2.5} />,
  CheckCircle: <CheckCircle size={18} />,
  AlertCircle: <AlertCircle size={18} />,
  TrendingUp: <TrendingUp size={18} />,
  Brain: <Brain size={20} />,
  AlertTriangle: <AlertTriangle size={20} />,
  Lightbulb: <Lightbulb size={20} />,
};

const MotionDiv = motion.div;

export default function Dashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(emptyDashboard);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const recentActivities = Array.isArray(dashboard.activities) ? dashboard.activities : [];

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      try {
        setIsLoading(true);
        setError("");

        const [response, statsResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/dashboard/overview`, {
            credentials: "include",
            headers: { Accept: "application/json" },
          }),
          fetch(`${API_BASE_URL}/workflows/stats`, {
            credentials: "include",
            headers: { Accept: "application/json" },
          }),
        ]);

        if (!response.ok || !statsResponse.ok) {
          throw new Error(`Dashboard API failed with status ${response.status}`);
        }

        const [result, statsResult] = await Promise.all([response.json(), statsResponse.json()]);
        if (isMounted) {
          const overview = result.data || emptyDashboard;
          const workflowStats = statsResult.data || statsResult;
          setDashboard({
            ...overview,
            topCards: {
              activeWorkflows: overview.topCards?.activeWorkflows || emptyDashboard.topCards.activeWorkflows,
              completedToday: overview.topCards?.completedToday || emptyDashboard.topCards.completedToday,
              failedWorkflows: overview.topCards?.failedWorkflows || emptyDashboard.topCards.failedWorkflows,
              workflowExecutions: {
                title: "Workflow Executions",
                value: workflowStats.total_executions ?? "-",
                change: "",
                trend: "up",
                color: "text-green-500",
                iconBg: "bg-gradient-to-r from-pink-500 to-purple-500",
                icon: "TrendingUp",
              },
            },
          });
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load dashboard data");
          setDashboard(emptyDashboard);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();
    window.addEventListener("dashboard:refresh", loadDashboard);

    return () => {
      isMounted = false;
      window.removeEventListener("dashboard:refresh", loadDashboard);
    };
  }, []);

  const topCards = useMemo(() => Object.values(dashboard.topCards || emptyDashboard.topCards), [dashboard.topCards]);
  const chartValues = dashboard.chartData?.values?.length ? dashboard.chartData.values : emptyDashboard.chartData.values;
  const chartPeak = Math.max(...chartValues, 1);

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen space-y-6 px-0 sm:px-0 lg:px-0 py-0 lg:py-0 bg-[#F8FAFC] dark:bg-[#0F172A] transition-all duration-300"
    >
      <div className="mb-2">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight"
        >
          Dashboard Overview
        </motion.h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400 text-[16px]">
          Real-time system performance and workflow activity overview
        </p>
        {isLoading && <p className="mt-2 text-sm text-blue-600 dark:text-cyan-400">Loading live dashboard data...</p>}
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {topCards.map((card, i) => (
          <MotionDiv
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            whileHover={{
              scale: 1.045,
              y: -6,
              rotateX: 4,
              rotateY: -4,
              boxShadow: "0px 20px 45px rgba(59,130,246,0.18)",
            }}
            whileTap={{ scale: 0.98 }}
            className="bg-white dark:bg-[#0F172A] border border-gray-200 dark:border-[#233044] shadow-md dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] p-6 rounded-2xl"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">{card.title}</p>

            <div className="flex items-center justify-between mt-4">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{card.value}</h2>
              <MotionDiv
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${card.iconBg}`}
              >
                {iconMap[card.icon] || iconMap.Workflow}
              </MotionDiv>
            </div>

            {card.change && <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${card.color}`}>
              {card.trend === "up" ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              <span>{card.change}</span>
            </div>}
          </MotionDiv>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#0F172A] dark:border-[#1E293B] p-6 rounded-2xl shadow border">
          <div className="flex justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Workflow Executions</h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">Weekly</span>
          </div>

          <div className="grid h-[205px] grid-cols-7 items-end gap-2 sm:gap-3">
            {chartValues.map((value, i) => {
              const height = Math.max((value / chartPeak) * 160, value > 0 ? 16 : 4);
              const isPeak = i === dashboard.chartData?.peakIndex && value > 0;
              const label = dashboard.chartData?.labels?.[i] || "";

              return (
                <div key={`${label || i}-${value}`} className="flex h-full min-w-0 flex-col items-center justify-end">
                  <MotionDiv
                    initial={{ height: 0 }}
                    animate={{ height }}
                    transition={{ type: "spring", stiffness: 120, damping: 10, delay: i * 0.08 }}
                    whileHover={{ filter: "brightness(1.08)" }}
                    title={`${label}: ${value} execution${value === 1 ? "" : "s"}`}
                    className={`relative w-full rounded-t-xl ${isPeak ? "bg-blue-500" : "bg-gray-300 dark:bg-gray-700"}`}
                  >
                    {isPeak && <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-black px-2 py-1 text-xs text-white">{value}</span>}
                  </MotionDiv>
                  <span className="mt-2 whitespace-nowrap text-[10px] text-gray-500 dark:text-gray-400 sm:text-xs">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] dark:border-[#1E293B] p-6 rounded-2xl shadow border">
          <div className="flex justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
              <Activity size={18} className="text-blue-600 dark:text-blue-400" />
              Active Workflows
            </h3>
            <button
              type="button"
              onClick={() => navigate("/work")}
              className="text-blue-600 dark:text-cyan-400 hover:text-cyan-300 transition-all duration-300 text-sm cursor-pointer"
            >
              View all
            </button>
          </div>

          {dashboard.activeWorkflows?.length ? (
            dashboard.activeWorkflows.map((item, i) => (
              <MotionDiv
                key={`${item.name}-${i}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ x: 6, backgroundColor: "rgba(59,130,246,0.04)" }}
                className="flex justify-between py-3 border-b last:border-none rounded-xl px-2 cursor-pointer transition-all"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">Running</span>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                  {item.runs}
                  <p className="text-xs">runs</p>
                </div>
              </MotionDiv>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No active workflows found.</p>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-[#0F172A] dark:border-[#1E293B] p-4 rounded-xl shadow border">
        <div className="flex justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
            <Ticket size={18} className="text-yellow-500 dark:text-yellow-400" />
            <span>Ticket Overview</span>
          </h3>
         <button
           type="button"
           onClick={() => navigate("/ticket")}
           className="flex items-center gap-[3px] text-blue-600 dark:text-cyan-400 hover:text-cyan-300 transition-all duration-300 text-sm font-medium cursor-pointer group hover:opacity-80"
         >
             Ticket Management
            <ArrowRight size={16} className="transition-all duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {(dashboard.ticketOverview?.cards || emptyDashboard.ticketOverview.cards).map((item, i) => (
            <MotionDiv
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className={`p-4 rounded-xl text-white ${item.color} shadow-[0_10px_30px_rgba(0,0,0,0.15)]`}
            >
              <p className="text-sm opacity-90">{item.title}</p>
              <h2 className="text-2xl font-bold mt-1">{item.value}</h2>
            </MotionDiv>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#0F172A] dark:border dark:border-[#1E293B] p-6 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[22px] font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
              <Brain size={20} className="text-purple-600 dark:text-purple-400" />
              AI-Driven Insights
            </h3>
            <button
              type="button"
              onClick={() => navigate("/ai")}
              className="flex items-center gap-[3px] text-blue-600 dark:text-cyan-400 hover:text-cyan-300 transition-all duration-300 text-sm font-medium cursor-pointer group hover:opacity-80"
            >
              View All
              <ArrowRight size={16} className="transition-all duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {dashboard.insights?.length ? (
            dashboard.insights.map((item, i) => (
              <MotionDiv
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, y: -4, boxShadow: "0px 18px 40px rgba(139,92,246,0.15)" }}
                className="p-3 mb-3 rounded-2xl ring-1 ring-gray-100 dark:ring-[#1F2937] bg-white dark:bg-[#0F172A] border border-gray-300 dark:border-[#1F2937] shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition-all duration-300"
              >
                <div className="flex gap-2">
                  <div className={`w-[50px] h-[50px] rounded-2xl flex items-center justify-center text-white ${item.bg}`}>
                    {iconMap[item.icon] || iconMap.Brain}
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-gray-900 dark:text-white">{item.title}</p>
                    <p className={`text-[13px] mt-2 leading-[24px] ${item.descColor}`}>{item.desc}</p>
                    <div className="flex items-center gap-2 mt-2 text-[13px] text-gray-500 dark:text-gray-400">
                      <span>Confidence: {item.confidence}</span>
                      <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                      <span className={item.impactColor}>{item.impact}</span>
                    </div>
                  </div>
                </div>
              </MotionDiv>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No AI insights found.</p>
          )}
        </div>

        <div className="bg-white dark:bg-[#0F172A] dark:border-[#1E293B] p-6 rounded-2xl shadow border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2 text-gray-900 dark:text-white">Recent Activity</h3>
          </div>

          {recentActivities.length > 0 ? (
            recentActivities.map((item, i) => (
              <MotionDiv
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6, backgroundColor: "rgba(168,85,247,0.04)" }}
                className="flex items-start gap-3 py-3 px-2 rounded-xl cursor-pointer transition-all"
              >
                <span className={`w-3 h-3 mt-2 rounded-full ${item.color}`}></span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
                  <p className="text-blue-600 dark:text-blue-400 text-sm">{item.desc}</p>
                  <p className="text-sm text-purple-600 dark:text-purple-400">{item.time}</p>
                </div>
              </MotionDiv>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No recent activity found.</p>
          )}
        </div>
      </div>
    </MotionDiv>
  );
}
