import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Users, Briefcase, Eye, Search, RotateCcw,
  ChevronRight, Lock, CheckCircle2, ChevronDown, Save,
  Info, XCircle, Settings, SlidersHorizontal
} from "lucide-react";
 
const RolePermissions = () => {
  const [activeTab, setActiveTab] = useState("role");
  const [selectedRole, setSelectedRole] = useState("Team Leader");
  const [selectedUser, setSelectedUser] = useState(null);
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
 
  // Animation states to make toggles interactive
  const [roleToggleStates, setRoleToggleStates] = useState({});
  const [userToggleStates, setUserToggleStates] = useState({});
 
  const handleRoleToggle = (title) => {
    setRoleToggleStates(prev => ({ ...prev, [title]: !prev[title] }));
  };
 
  const handleUserToggle = (id) => {
    setUserToggleStates(prev => ({ ...prev, [id]: !prev[id] }));
  };

 
 
  const figmaScrollbar = `
    [&::-webkit-scrollbar]:w-[17px]
    [&::-webkit-scrollbar-track]:bg-[#6A7282]
    [&::-webkit-scrollbar-track]:rounded-[30px]
    [&::-webkit-scrollbar-thumb]:bg-[#1D8FFF]
    [&::-webkit-scrollbar-thumb]:rounded-[30px]
    [&::-webkit-scrollbar-thumb]:border-[2px]
    [&::-webkit-scrollbar-thumb]:border-solid
    [&::-webkit-scrollbar-thumb]:border-[#6A7282]
    [&::-webkit-scrollbar-thumb]:min-h-[47px]
    hover:[&::-webkit-scrollbar-thumb]:bg-[#0F7AE5]
  `;
 
  const roles = [
    {
      name: "Team Leader",
      icon: Users,
      color: "text-[#FF9900]",
      bg: "bg-[#FFF4E5]",
      border: "border-[#FF9900]",
      modules: 7,
      coreCount: 7,
      desc: "Manages team tasks, and SLA monitoring",
      items: [
        { title: "My Team", desc: "Team member directory & stats" },
        { title: "Task Board", desc: "Kanban-style task management" },
        { title: "Workload", desc: "Team workload distribution analysis" },
        { title: "SLA Tracking", desc: "SLA breach alerts" },
        { title: "Approvals", desc: "Pending approvals queue" },
        { title: "Team Reports", desc: "Team performance & trend reports" }
      ]
    },
    {
      name: "Business User",
      icon: Briefcase,
      color: "text-[#00C06E]",
      bg: "bg-[#E6F9F0]",
      border: "border-[#00C06E]",
      modules: 8,
      coreCount: 4,
      desc: "Submits and tracks business requests tickets",
      items: [
        { title: "My Tickets", desc: "Track all submitted tickets" },
        { title: "New Tickets", desc: "Submit new requests & issues" },
        { title: "Assigned to me", desc: "Tickets assigned to me" },
        { title: "SLA Tracking", desc: "For tracking the SLA" }
      ]
    },
    {
      name: "Viewer",
      isViewOnly: true,
      icon: Eye,
      color: "text-[#64748B]",
      bg: "bg-[#F1F5F9]",
      border: "border-[#CBD5E1]",
      modules: 4,
      coreCount: 3,
      desc: "Read-only access reports, and workflow status",
      items: [
        { title: "Workflow Monitor", desc: "Live workflow status monitoring" },
        { title: "Reports", desc: "View-only report access" },
        { title: "Analytics", desc: "View-only analytics & insights" }
      ]
    }
  ];
 
  const users = [
    { id: 1, name: "Sarah Chen", role: "Team Leader", email: "sarah@flowiq.io", initial: "SC", color: "bg-[#5D5FEF]", badge: "text-[#FF9900] bg-[#FFF4E5] font-['Inter']" },
    { id: 2, name: "Jordan Lee", role: "Business User", email: "jordan@flowiq.io", initial: "JL", color: "bg-[#5D5FEF]", badge: "text-[#00C06E] bg-[#E6F9F0] font-['Inter']" },
    { id: 3, name: "Taylor Kim", role: "Viewer", email: "taylor@flowiq.io", initial: "TK", color: "bg-[#5D5FEF]", badge: "text-[#64748B] bg-[#F1F5F9] font-['Inter']" },
  ];
 
  const adminModules = [
    { id: "dash", title: "Dashboard", desc: "Admin overview & system KPIs" },
    { id: "um", title: "User Management", desc: "Invite, edit, and remove organization users" },
    { id: "org", title: "Organizations", desc: "Manage organizations & departments" },
    { id: "api", title: "API Integrations", desc: "Configure API connectors & webhooks" },
    { id: "ana", title: "Analytics", desc: "Platform-wide analytics & usage reports" },
    { id: "audit", title: "Audit Logs", desc: "Full system audit trail" },
    { id: "sys", title: "System Settings", desc: "Global platform configuration" },
    { id: "perm", title: "Role Permissions", desc: "Manage role-based module access" },
  ];
 
  const currentRole = roles.find(r => r.name === selectedRole);
 
  return (
    <div className="bg-[#F8F9FD] dark:bg-[#0F172A] p-0 sm:p-0 md:p-0 lg:p-0 font-sans min-h-screen text-[#1E293B] dark:text-white transition-colors duration-300">
 
      {/* HEADER SECTION */}
 
      <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-6 mb-6 sm:mb-10">
        <div className="w-full sm:w-auto">
          <div className="flex items-center gap-2 sm:gap-3">
            <Shield size={24} sm:size={32} md:size={36} className="text-[#3B82F6]" strokeWidth={2.5} />
            <h1 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[34px] font-bold text-[#0F172A] dark:text-white tracking-tight">Role Permissions</h1>
          </div>
          <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-base text-[#64748B] dark:text-gray-400 mt-1 sm:mt-2">Configure module access for each role across the platform</p>
        </div>
 
        {/* Tab Switcher - Slidably Animated Selection Pill */}
        <div className="flex bg-[#F1F5F9] dark:bg-[#0F172A] p-1 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 relative w-full sm:w-auto">
          <button
            onClick={() => { setActiveTab('role'); setSelectedUser(null); }}
            className={`flex-1 sm:flex-none px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 text-xs sm:text-sm font-bold rounded-xl relative z-10 transition-colors duration-300 whitespace-nowrap ${activeTab === 'role' ? 'text-white' : 'text-[#94A3B8] dark:text-slate-400 hover:text-[#64748B] dark:hover:text-slate-300'}`}
          >
            {activeTab === 'role' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-[#4361EE] rounded-xl shadow-[0_8px_20px_rgba(67,97,238,0.4)] z-[-1]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            Role Access
          </button>
          <button
            onClick={() => setActiveTab('user')}
            className={`flex-1 sm:flex-none px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 text-xs sm:text-sm font-bold rounded-xl relative z-10 transition-colors duration-300 whitespace-nowrap ${activeTab === 'user' ? 'text-white' : 'text-[#94A3B8] dark:text-slate-400 hover:text-[#64748B] dark:hover:text-slate-300'}`}
          >
            {activeTab === 'user' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-[#4361EE] rounded-xl shadow-[0_8px_20px_rgba(67,97,238,0.4)] z-[-1]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            Per-User Override
          </button>
        </div>
      </div>
 
      <div className="max-w-screen-2xl mx-auto bg-white dark:bg-slate-900 rounded-[20px] sm:rounded-[24px] md:rounded-[28px] lg:rounded-[32px] border border-[#E2E8F0] dark:border-slate-700 shadow-sm min-h-[600px] sm:min-h-[700px] lg:min-h-[750px] flex flex-col lg:flex-row overflow-hidden">
       
        {/* LEFT SIDEBAR */}
        <div className="w-full lg:w-[280px] xl:w-[340px] border-b lg:border-b-0 lg:border-r border-[#F1F5F9] dark:border-slate-700 p-4 sm:p-5 md:p-6 lg:p-7 flex flex-col bg-white dark:bg-slate-900">
          <h3 className="text-[11px] sm:text-[12px] font-bold text-[#94A3B8] dark:text-gray-400 tracking-[0.15em] mb-4 sm:mb-6">
            {activeTab === 'role' ? 'SELECT ROLE' : ''}
          </h3>
         
          <div className={`space-y-3 sm:space-y-4 flex-1 overflow-y-auto pr-1 max-h-[300px] sm:max-h-[400px] lg:max-h-none ${figmaScrollbar}`}>
            <AnimatePresence mode="wait">
              {activeTab === 'role' ? (
                <motion.div
                  key="roles-panel"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {roles.map(role => (
                    <motion.div
                      key={role.name}
                      onClick={() => setSelectedRole(role.name)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={`p-3 sm:p-4 lg:p-5 rounded-[18px] sm:rounded-[20px] lg:rounded-[22px] cursor-pointer border transition-all flex items-center justify-between gap-2 sm:gap-3 ${
                        selectedRole === role.name
                        ? `bg-white dark:bg-slate-800 ${role.border} shadow-md ring-1 ${role.border}`
                        : "bg-white dark:bg-slate-800 border-[#F1F5F9] dark:border-slate-700 hover:border-[#CBD5E1] dark:hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 min-w-0">
                        <div className={`p-2 sm:p-2.5 rounded-lg sm:rounded-xl ${role.bg} flex-shrink-0`}>
                          <role.icon size={18} sm:size={20} md:size={22} className={role.color} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] sm:text-[14px] md:text-[15px] font-bold text-[#0F172A] dark:text-white truncate">{role.name}</p>
                          <p className="text-[10px] sm:text-[11px] text-[#94A3B8] dark:text-gray-400 mt-0.5 truncate">{role.modules} modules • Default</p>
                        </div>
                      </div>
                      {selectedRole === role.name && (
                        <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="flex-shrink-0">
                          <ChevronRight size={16} sm:size={18} className={role.color} />
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="users-panel"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="relative mb-4 sm:mb-6">
                    <Search size={14} className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] dark:text-slate-500 w-[14px] h-[14px] sm:w-[16px] sm:h-[16px]" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 md:py-3.5 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-600 rounded-[16px] sm:rounded-[18px] text-xs sm:text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all"
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {users.filter(u => u.name.toLowerCase().includes(userSearchQuery.toLowerCase())).map(user => (
                      <motion.div
                        key={user.id}
                        onClick={() => setSelectedUser(user)}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className={`p-3 sm:p-4 rounded-[18px] sm:rounded-[22px] border flex items-center justify-between gap-2 cursor-pointer transition-all ${
                          selectedUser?.id === user.id ? "bg-[#F5F7FF] dark:bg-slate-800 border-[#4361EE] dark:border-blue-500 ring-1 ring-[#4361EE] dark:ring-blue-500 shadow-sm" : "bg-white dark:bg-slate-800 border-[#E2E8F0] dark:border-slate-700 hover:border-[#CBD5E1] dark:hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0">
                          <div className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full ${user.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{user.initial}</div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white truncate">{user.name}</p>
                            <span className={`text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-md font-bold mt-1 inline-block ${user.badge}`}>{user.role}</span>
                          </div>
                        </div>
                        {selectedUser?.id === user.id && (
                          <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="flex-shrink-0">
                            <ChevronRight size={14} sm:size={16} className="text-[#4361EE]" />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
 
          {activeTab === 'role' && (
            <div className="mt-auto bg-[#FFF1F2] dark:bg-[#0F172A] border border-[#FFE4E6] dark:border-slate-700 rounded-[16px] sm:rounded-[18px] lg:rounded-[20px] p-3 sm:p-4 lg:p-5 text-[12px] sm:text-[13px]">
              <div className="flex items-center gap-2 mb-2">
                <Lock size={12} sm:size={13} lg:size={14} className="text-[#F43F5E] flex-shrink-0"/>
                <p className="font-bold text-[#F43F5E] dark:text-red-400 truncate">Administrator</p>
              </div>
              <p className="text-[11px] sm:text-[12px] text-[#FB7185] dark:text-red-300 leading-relaxed">
                Admins always have full platform access. Permissions cannot be restricted.
              </p>
            </div>
          )}
        </div>
 
        {/* RIGHT CONTENT AREA */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 overflow-y-auto bg-[#FCFDFF] dark:bg-[#0F172A] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <AnimatePresence mode="wait">
            {activeTab === 'user' && (
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#EEF2FF] dark:bg-[#0F172A] border border-[#E0E7FF] dark:border-blue-900 rounded-[16px] sm:rounded-[18px] md:rounded-[20px] px-3 sm:px-4 md:px-5 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 mb-6 sm:mb-10 w-full"
              >
                <div className="flex items-start sm:items-center gap-2 sm:gap-3 min-w-0">
                  <div className="p-1.5 sm:p-2 bg-[#4361EE] rounded-full text-white flex-shrink-0">
                    <Info size={14} sm:size={16} strokeWidth={3} />
                  </div>
                  <p className="text-[11px] sm:text-[12px] text-[#4361EE] dark:text-blue-300 font-semibold">
                    Per-user permissions override role defaults. Role-level changes affect custom overrides.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
 
          <AnimatePresence mode="wait">
            {activeTab === 'role' ? (
              <motion.div
                key="role-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`border ${currentRole.border} ${currentRole.bg} dark:bg-[#0F172A] dark:border-slate-700 rounded-[18px] sm:rounded-[20px] md:rounded-[24px] p-4 sm:p-5 md:p-6 flex flex-col md:flex-row flex-wrap justify-between items-start md:items-center gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8 shadow-sm`}>
                  <div className="flex flex-row gap-3 sm:gap-4 md:gap-5 items-center w-full md:w-auto min-w-0">
                    <div className={`p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-[#F1F5F9] dark:border-slate-700 flex-shrink-0`}>
                      <currentRole.icon size={22} className={`sm:w-6 sm:h-6 md:w-7 md:h-7 ${currentRole.color}`} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#0F172A] dark:text-white leading-snug">{currentRole.name} Permissions</h2>
                      <p className="text-[11px] sm:text-xs md:text-sm text-[#64748B] dark:text-gray-400 mt-0.5 leading-snug">{currentRole.desc}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full md:w-auto mt-3 md:mt-0 flex-shrink-0 md:ml-auto">
                    <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                      <div className="flex-1 sm:flex-none bg-white dark:bg-slate-900 px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl border border-gray-100 dark:border-slate-700 flex justify-center items-center gap-1.5 min-w-0 shadow-sm">
                        <span className="text-xs sm:text-[13px] font-bold dark:text-white whitespace-nowrap">{currentRole.modules}</span>
                        <span className="text-[10px] sm:text-[11px] text-[#94A3B8] dark:text-slate-400 font-medium whitespace-nowrap">total</span>
                      </div>
                      <div className="flex-1 sm:flex-none bg-white dark:bg-slate-900 px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl border border-gray-100 dark:border-slate-700 flex justify-center items-center gap-1.5 min-w-0 shadow-sm">
                        <span className="text-xs sm:text-[13px] font-bold text-[#10B981] dark:text-green-400 whitespace-nowrap">{currentRole.coreCount}</span>
                        <span className="text-[10px] sm:text-[11px] text-[#94A3B8] dark:text-slate-400 font-medium whitespace-nowrap">core</span>
                      </div>
                    </div>
                    <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white dark:bg-slate-900 rounded-lg sm:rounded-xl border border-gray-100 dark:border-slate-700 text-xs sm:text-[13px] font-bold text-[#64748B] dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 shadow-sm transition-colors active:scale-95 whitespace-nowrap">
                        <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0"/> <span>Reset</span>
                      </button>
                      <button className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#F1F5F9] dark:bg-slate-800 rounded-lg sm:rounded-xl border border-[#E2E8F0] dark:border-slate-700 text-xs sm:text-[13px] font-bold text-[#94A3B8] dark:text-slate-400 cursor-not-allowed whitespace-nowrap">
                        <Save className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0"/> <span>Saved</span>
                      </button>
                    </div>
                  </div>
                </div>
 
                <div className="relative mb-6 sm:mb-8">
                  <Search size={16} sm:size={18} className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] dark:text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search modules..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-600 rounded-[16px] sm:rounded-[18px] md:rounded-[20px] text-xs sm:text-sm text-[#0F172A] dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none shadow-sm focus:border-blue-400 dark:focus:border-blue-500"
                  />
                </div>
 
                <div className="border border-[#F1F5F9] dark:border-slate-700 rounded-[18px] sm:rounded-[20px] md:rounded-[24px] bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
                  <div className="bg-[#F8FAFC] dark:bg-slate-800 px-4 sm:px-6 md:px-8 py-3 sm:py-4 border-b border-[#F1F5F9] dark:border-slate-700 flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold text-[#334155] dark:text-white min-w-0">
                      <Users size={14} sm:size={16} md:size={18} className="text-[#64748B] dark:text-gray-400 flex-shrink-0"/>
                      <span className="truncate">{selectedRole}</span>
                    </div>
 
                    <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                      {selectedRole === "Team Leader" && (
                        <span className="text-[9px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 rounded-full font-bold bg-[#EEF2FF] dark:bg-blue-900 text-[#6366F1] dark:text-blue-300 whitespace-nowrap">
                          Core Role
                        </span>
                      )}
                      {selectedRole !== "Viewer" && (
                        <span className="text-xs sm:text-sm font-bold text-[#64748B] dark:text-gray-400 whitespace-nowrap">
                          {currentRole.coreCount}/{currentRole.coreCount}
                        </span>
                      )}
                      {selectedRole !== "Viewer" && <ChevronDown size={16} sm:size={18} md:size={20} className="text-[#94A3B8] dark:text-gray-500 flex-shrink-0" />}
                    </div>
                  </div>
                 
                  <div className="divide-y divide-[#F1F5F9] dark:divide-slate-700">
                    {currentRole.items
                      .filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((item, idx) => {
                        const isToggled = roleToggleStates[item.title] ?? true;
                        return (
                          <div key={idx} className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 hover:bg-[#FBFCFF] dark:hover:bg-slate-800 transition-colors">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                {selectedRole === "Viewer" && <span className="w-2 h-2 bg-[#3B82F6] rounded-full flex-shrink-0"></span>}
                                <p className="text-xs sm:text-[15px] font-bold text-[#334155] dark:text-white">{item.title}</p>
                                {selectedRole !== "Business User" && selectedRole !== "Viewer" && (
                                  <Lock size={12} sm:size={14} className="text-[#CBD5E1] dark:text-gray-600 flex-shrink-0" />
                                )}
                                {selectedRole === "Viewer" && (
                                  <div className="flex items-center gap-1">
                                    <Lock size={11} sm:size={12} className="text-[#94A3B8] dark:text-gray-500 flex-shrink-0" />
                                    <span className="text-[10px] sm:text-[11px] text-[#94A3B8] dark:text-gray-400 font-semibold">Own Role</span>
                                  </div>
                                )}
                              </div>
                              <p className="text-xs sm:text-sm text-[#94A3B8] dark:text-gray-400 mt-1 sm:mt-0.5">{item.desc}</p>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                               <CheckCircle2 size={18} sm:size={22} className={isToggled ? "text-[#10B981]" : "text-[#CBD5E1] dark:text-gray-600"} />
                               {/* Smooth Sliding Toggle Switch */}
                               <div
                                  onClick={() => handleRoleToggle(item.title)}
                                  className={`w-11 sm:w-12 h-5 sm:h-6 rounded-full p-1 relative cursor-pointer shadow-inner transition-colors duration-200 flex items-center flex-shrink-0 ${isToggled ? "bg-[#4361EE]" : "bg-[#E2E8F0] dark:bg-slate-700"}`}
                               >
                                  <motion.div
                                    layout
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    className="w-3.5 sm:w-4 h-3.5 sm:h-4 bg-white rounded-full shadow-sm"
                                    style={{ marginLeft: isToggled ? 'auto' : '0' }}
                                  />
                               </div>
                            </div>
                          </div>
                        );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="user-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                {selectedUser ? (
                  <>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5 mb-6 sm:mb-10">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-[16px] sm:rounded-[18px] lg:rounded-[22px] ${selectedUser.color} flex items-center justify-center text-white text-lg sm:text-xl lg:text-2xl font-bold shadow-lg shadow-indigo-100 flex-shrink-0`}>
                        {selectedUser.initial}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white truncate">{selectedUser.name}</h2>
                          <span className="bg-[#F1F5F9] dark:bg-blue-900 text-[#64748B] dark:text-blue-300 text-[9px] sm:text-[10px] px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-bold tracking-[0.1em] border border-[#E2E8F0] dark:border-blue-800 whitespace-nowrap">Role Defaults</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#94A3B8] dark:text-gray-400 font-semibold mt-1 sm:mt-1 tracking-wide truncate">{selectedUser.email} • {selectedUser.role}</p>
                      </div>
                    </div>
 
                    <div className="border border-[#F1F5F9] dark:border-slate-700 bg-white dark:bg-slate-900 rounded-[18px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden shadow-sm">
                      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 border-b border-[#F1F5F9] dark:border-slate-700 flex justify-between items-center gap-2 bg-[#F8FAFC] dark:bg-slate-800">
                        <div className="flex items-center gap-2 sm:gap-3 text-[#334155] dark:text-white text-xs sm:text-sm font-bold min-w-0">
                          <SlidersHorizontal size={14} sm:size={16} md:size={18} className="flex-shrink-0"/>
                          <span className="truncate">Administrator</span>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                            <span className="text-xs sm:text-sm font-bold text-[#94A3B8] dark:text-gray-400 whitespace-nowrap">0/8</span>
                            <ChevronDown size={16} sm:size={18} md:size={20} className="text-[#94A3B8] dark:text-gray-500 cursor-pointer flex-shrink-0"/>
                        </div>
                      </div>
                     
                      <div className={`max-h-[400px] sm:max-h-[500px] overflow-y-auto divide-y divide-[#F1F5F9] dark:divide-slate-700 ${figmaScrollbar}`}>
                        {adminModules.map(m => {
                          const isToggled = userToggleStates[m.id] ?? false;
                          return (
                            <div key={m.id} className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 hover:bg-[#FBFCFF] dark:hover:bg-slate-800 transition-colors">
                              <div className="min-w-0">
                                <p className="text-xs sm:text-[15px] font-bold text-[#334155] dark:text-white truncate">{m.title}</p>
                                <p className="text-[11px] sm:text-[13px] text-[#94A3B8] dark:text-gray-400 mt-0.5 line-clamp-2">{m.desc}</p>
                              </div>
                              <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                                 <XCircle size={18} sm:size={22} className={isToggled ? "text-[#F43F5E]" : "text-[#CBD5E1] dark:text-gray-600"} />
                                 {/* Smooth Sliding Toggle Switch */}
                                 <div
                                    onClick={() => handleUserToggle(m.id)}
                                    className={`w-11 sm:w-12 h-5 sm:h-6 rounded-full p-1 relative cursor-pointer transition-colors duration-200 flex items-center flex-shrink-0 ${isToggled ? "bg-[#4361EE]" : "bg-[#E2E8F0] dark:bg-slate-700"}`}
                                 >
                                    <motion.div
                                      layout
                                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                      className="w-3.5 sm:w-4 h-3.5 sm:h-4 bg-white rounded-full shadow-sm"
                                      style={{ marginLeft: isToggled ? 'auto' : '0' }}
                                    />
                                 </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="h-[400px] sm:h-[500px] md:h-[600px] flex flex-col items-center justify-center text-center px-4">
                    <div className="relative mb-6 sm:mb-8 w-[40px] h-[40px] sm:w-[48px] sm:h-[48px]">
                      <Users size={40} sm:size={50} className="text-[#F1F5F9] dark:text-slate-700" strokeWidth={1} />
                      <Settings size={16} sm:size={20} className="text-[#CBD5E1] dark:text-slate-700 absolute bottom-0 right-0 bg-white dark:bg-slate-800 rounded-full p-1 shadow-sm" />
                    </div>
                    <p className="text-[#94A3B8] dark:text-slate-400 text-[14px] sm:text-[16px] md:text-[18px] leading-[20px] font-normal tracking-[0px] text-center max-w-[350px] sm:max-w-[454px]">
                      Select a user to configure their individual permissions
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
 
export default RolePermissions;
 
 