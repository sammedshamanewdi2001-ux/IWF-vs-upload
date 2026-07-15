import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Save,
  Zap,
  TrendingUp,
  Clock,
  Sliders,
  Shield,
  Tag,
  RefreshCcw,
  ArrowRight
} from "lucide-react";

const AiInsights = () => {
  const [engineEnabled, setEngineEnabled] = useState(true);
  const [autoAssignment, setAutoAssignment] = useState(true);
  const [learnFromFeedback, setLearnFromFeedback] = useState(true);
  const [priorityRouting, setPriorityRouting] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);

  const containerVariants = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

  const routingLogicData = [
    {
      category: "Bug Report",
      catColor: "text-red-600 bg-red-100",
      agent: "Sarah Johnson",
      desc: "Highest bug resolution rate (12 tickets, 4.8 CSAT)",
      confidence: 94,
    },
    {
      category: "Account Access",
      catColor: "text-blue-600 bg-blue-100",
      agent: "Emily Rodriguez",
      desc: "Support specialist with fastest account resolution (0.9h avg)",
      confidence: 91,
    },
    {
      category: "Performance",
      catColor: "text-orange-600 bg-orange-100",
      agent: "James Wilson",
      desc: "DevOps expertise and infra monitoring experience",
      confidence: 88,
    },
    {
      category: "Feature Request",
      catColor: "text-emerald-600 bg-emerald-100",
      agent: "Michael Chen",
      desc: "Product Manager — best positioned for feature prioritization",
      confidence: 86,
    },
    {
      category: "Security",
      catColor: "text-purple-600 bg-purple-100",
      agent: "James Wilson",
      desc: "DevOps & Infrastructure handles security and SSO tickets",
      confidence: 93,
    },
    {
      category: "Integration",
      catColor: "text-indigo-600 bg-indigo-100",
      agent: "Sarah Johnson",
      desc: "Senior Developer with API integration experience",
      confidence: 89,
    },
    {
      category: "Billing",
      catColor: "text-orange-600 bg-orange-100",
      agent: "Michael Chen",
      desc: "Product team handles subscription and billing escalations",
      confidence: 82,
    },
    {
      category: "Mobile App",
      catColor: "text-pink-600 bg-pink-100",
      agent: "Alex Turner",
      desc: "UI/UX Designer with mobile platform experience",
      confidence: 79,
    },
  ];

  const getConfidenceColor = (score) => {
    if (score >= 90) return "text-emerald-500";
    if (score >= 80) return "text-orange-500";
    return "text-red-500";
  };

  const getConfidenceBgColor = (score) => {
    if (score >= 90) return "bg-emerald-500";
    if (score >= 80) return "bg-orange-500";
    return "bg-red-500";
  };

  const renderRoutingRow = (row, idx, isLast = false) => (
    <motion.div
  key={idx}
  initial={{ opacity: 0, x: -20 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.4,
    delay: idx * 0.08,
  }}
  whileHover={{
    x: 8,
    backgroundColor: "rgba(59,130,246,0.04)",
  }}
  className={`flex items-start flex-wrap sm:flex-nowrap py-4 border-b border-gray-100 dark:border-gray-800/50 ${isLast ? 'last:border-0' : ''}`}
    >
      {/* Category Badge & Arrow */}
      <div className="w-full sm:w-[170px] flex items-center justify-between sm:justify-start gap-4 shrink-0 pt-0.5 mb-2 sm:mb-0">
        <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[12px] font-bold ${row.catColor}`}>
          {row.category}
        </span>
        <ArrowRight size={16} strokeWidth={2} className="text-gray-300 dark:text-gray-600 shrink-0 hidden sm:block" />
      </div>

      {/* Agent Info */}
      <div className="flex-1 min-w-0 ml-0 sm:ml-2">
        <h4 className="text-[14px] font-semibold text-gray-900 dark:text-white">{row.agent}</h4>
        <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">{row.desc}</p>
      </div>

      {/* Confidence */}
      <div className="w-full sm:w-[130px] flex flex-col shrink-0 ml-auto mt-3 sm:mt-0">
        <div className="flex items-center justify-between w-full mb-1.5">
          <span className="text-[12px] text-gray-400">Confidence</span>
          <span className={`text-[13px] font-bold ${getConfidenceColor(row.confidence)}`}>
            {row.confidence}%
          </span>
        </div>
        <div className="w-full h-[5px] bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${getConfidenceBgColor(row.confidence)}`}
            style={{ width: `${row.confidence}%` }}
          />
        </div>
      </div>
    </motion.div>
  );

  return (
  <div
className="
flex flex-col
h-full
w-full
overflow-y-auto
bg-[#F4F7FE]
dark:bg-[#0F172A]
px-0
sm:px-0
md:px-0
xl:px-0
2xl:px-0
3xl:px-0
py-0
font-['Inter']
"
  style={{
    scrollBehavior: "smooth",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  }}
>

      {/* Header */}
      <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <Brain size={32} className="text-blue-600" />
            <h1 className="text-[28px] font-bold text-gray-900 dark:text-white">AI Insights</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-[15px]">
            Configure AI-powered ticket routing, assignment logic, and confidence thresholds
          </p>
        </div>
        <motion.button
  whileHover={{
    scale: 0.95,
  }}
  whileTap={{
    scale: 0.85,
  }}
  className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-blue-500/30"
> <Save size={18} />
          Save Settings
        </motion.button>
      </div>

      <motion.div
  variants={containerVariants}
  initial="hidden"
  animate="show"
  className="flex flex-col gap-8 w-full min-w-0"
>
        {/* Top Section - AI Assignment Engine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-50/80 to-blue-50/50 border-2 border-blue-500 rounded-2xl p-6 dark:from-[#1E293B] dark:to-[#0F172A] dark:border-blue-500"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-8 gap-6 sm:gap-0">
            <div className="flex items-center gap-4">
              <div className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30 shrink-0">
                <Brain size={24} className="text-white sm:w-7 sm:h-7" />
              </div>
              <div>
                <h2 className="text-[18px] sm:text-[20px] font-semibold text-gray-900 dark:text-white">AI Assignment Engine</h2>
                <p className="text-[13px] sm:text-[14px] text-gray-500 dark:text-gray-400 mt-1">AI is actively analyzing and routing tickets to optimal agents</p>
              </div>
            </div>

            <button
              onClick={() => setEngineEnabled(!engineEnabled)}
              className={`w-[52px] h-[30px] rounded-full p-1 transition-colors duration-300 ease-in-out shrink-0 self-end sm:self-start ${engineEnabled ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`}
            >
              <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${engineEnabled ? 'translate-x-[22px]' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
  whileHover={{
    y: -6,
    scale: 1.03,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
  }}
  className="bg-white dark:bg-[#1E293B] rounded-xl p-5 flex flex-col items-center justify-center shadow-sm"
>
              <Zap size={22} className="text-blue-500 mb-2" />
              <span className="text-[24px] font-bold text-gray-900 dark:text-white">47</span>
              <span className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Assignments today</span>
            </motion.div>
            <motion.div
  whileHover={{
    y: -6,
    scale: 1.03,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
  }}
  className="bg-white dark:bg-[#1E293B] rounded-xl p-5 flex flex-col items-center justify-center shadow-sm"
>
   <TrendingUp size={22} className="text-blue-500 mb-2" />
              <span className="text-[24px] font-bold text-gray-900 dark:text-white">88%</span>
              <span className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Avg confidence</span>
            </motion.div>
            <motion.div
  whileHover={{
    y: -6,
    scale: 1.03,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
  }}
  className="bg-white dark:bg-[#1E293B] rounded-xl p-5 flex flex-col items-center justify-center shadow-sm"
>
    <RefreshCcw size={22} className="text-blue-500 mb-2" />
              <span className="text-[24px] font-bold text-gray-900 dark:text-white">3.2h</span>
              <span className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Time saved</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Middle Section - Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:gap-10 gap-6">

          {/* Configuration */}
          
          
          <motion.div
  variants={itemVariants}
  whileHover={{
    y: -6,
  }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-[#1E293B] border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sliders size={20} className="text-blue-500" />
              <h3 className="text-[18px] font-semibold text-gray-900 dark:text-white">Configuration</h3>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[15px] font-medium text-gray-900 dark:text-white">Auto-Assignment</h4>
                  <p className="text-[13px] text-gray-500 mt-0.5">Automatically assign tickets above confidence threshold</p>
                </div>
                <button
                  onClick={() => setAutoAssignment(!autoAssignment)}
                  className={`w-[48px] h-[28px] rounded-full p-1 transition-colors duration-300 shrink-0 ${autoAssignment ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                >
                  <div className={`w-[20px] h-[20px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${autoAssignment ? 'translate-x-[20px]' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[15px] font-medium text-gray-900 dark:text-white">Learn from Feedback</h4>
                  <p className="text-[13px] text-gray-500 mt-0.5">Improve model using agent reassignments and CSAT scores</p>
                </div>
                <button
                  onClick={() => setLearnFromFeedback(!learnFromFeedback)}
                  className={`w-[48px] h-[28px] rounded-full p-1 transition-colors duration-300 shrink-0 ${learnFromFeedback ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                >
                  <div className={`w-[20px] h-[20px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${learnFromFeedback ? 'translate-x-[20px]' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[15px] font-medium text-gray-900 dark:text-white">Priority-Based Routing</h4>
                  <p className="text-[13px] text-gray-500 mt-0.5">Apply different routing rules per ticket priority level</p>
                </div>
                <button
                  onClick={() => setPriorityRouting(!priorityRouting)}
                  className={`w-[48px] h-[28px] rounded-full p-1 transition-colors duration-300 shrink-0 ${priorityRouting ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                >
                  <div className={`w-[20px] h-[20px] bg-white rounded-full shadow-sm transform transition-transform duration-300 ${priorityRouting ? 'translate-x-[20px]' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="mt-2 pt-6 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-[15px] font-medium text-gray-900 dark:text-white">Confidence Threshold</h4>
                    <p className="text-[13px] text-gray-500 mt-0.5">Min confidence for auto-assignment</p>
                  </div>
                  <span className="text-[20px] font-bold text-blue-500">{confidenceThreshold}%</span>
                </div>

                <div className="relative w-full h-[6px] bg-[#E2E8F0] dark:bg-gray-700 rounded-full mt-4 mb-3">
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                    className="absolute top-[-7px] left-0 w-full h-5 opacity-0 cursor-pointer z-10"
                  />
                  <div
                    className="absolute top-[-5px] w-4 h-4 bg-[#3B82F6] rounded-full shadow-sm cursor-pointer pointer-events-none"
                    style={{ left: `calc(${((confidenceThreshold - 50) / 49) * 100}% - 8px)` }}
                  />
                </div>

                <div className="flex justify-between text-[14px] text-[#94A3B8] dark:text-gray-400">
                  <span>50% (permissive)</span>
                  <span>99% (strict)</span>
                </div>
              </div>

              <div className="bg-[#FFF9EA] dark:bg-amber-900/20 rounded-xl p-4 flex items-center gap-3">
                <Zap size={20} className="text-[#F59E0B] shrink-0" strokeWidth={1.5} />
                <span className="text-[12px] text-[#B45309] dark:text-amber-500">
                  Balanced — most tickets auto-routed, ambiguous go to queue
                </span>
              </div>
            </div>
          </motion.div>

          {/* Priority Routing Rules */}
          <motion.div
  variants={itemVariants}
  whileHover={{ y: -4 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-[#1E293B] border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <Shield size={20} className="text-blue-500" />
              <h3 className="text-[18px] font-semibold text-gray-900 dark:text-white">Priority Routing Rules</h3>
            </div>

            <div className="flex flex-col gap-4 flex-1">
              {/* Rule 1 */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[14px] font-semibold text-gray-900 dark:text-white">Critical</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 uppercase tracking-wide">Auto</span>
                  </div>
                  <p className="text-[13px] text-gray-500 dark:text-gray-400">Immediate assignment + alert all team leaders</p>
                </div>
              </div>

              {/* Rule 2 */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[14px] font-semibold text-gray-900 dark:text-white">High</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 uppercase tracking-wide">Auto</span>
                  </div>
                  <p className="text-[13px] text-gray-500 dark:text-gray-400">Auto-assign to available agent in relevant team</p>
                </div>
              </div>

              {/* Rule 3 */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[14px] font-semibold text-gray-900 dark:text-white">Medium</span>
                  </div>
                  <p className="text-[13px] text-gray-500 dark:text-gray-400">Queue for assignment within 4 hours</p>
                </div>
              </div>

              {/* Rule 4 */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[14px] font-semibold text-gray-900 dark:text-white">Low</span>
                  </div>
                  <p className="text-[13px] text-gray-500 dark:text-gray-400">Add to standard queue — no auto-assignment</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section - AI Routing Logic */}
        <motion.div
  variants={itemVariants}
  whileHover={{ y: -4 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-[#1E293B] border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-10"
        >
          <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4 mb-4">
            <div className="flex items-start gap-3">
              <Tag size={20} className="text-blue-500 mt-0.5 sm:mt-0" />
              <div>
                <h3 className="text-[18px] font-semibold text-gray-900 dark:text-white leading-tight">AI Routing Logic</h3>
                <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Recommended agent per ticket category with confidence scores</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-[13px] font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 transition-colors shrink-0">
              Retrain model <RefreshCcw size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 2xl:grid-cols-2 2xl:gap-x-12">
            <div className="flex flex-col">
              {routingLogicData.slice(0, 4).map((row, idx) => renderRoutingRow(row, idx, idx === 3))}
            </div>
            <div className="flex flex-col">
              {routingLogicData.slice(4).map((row, idx) => renderRoutingRow(row, idx, idx === 3))}
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default AiInsights;
