import {
  LayoutDashboard,
  Users,
  Shield,
  Ticket,
  UserCheck,
  Workflow,
  Zap,
  Brain,
  Activity,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Network
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";


import roleImg from "../../assets/dashboard/roles.png";


const menuData = [
  {
    title: "Overview",
    desc: "System dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "User Management",
    desc: "Manage users & roles",
    path: "/users",
    icon: Users,
  },
  {
    title: "Role Permissions",
    desc: "Manage roles & permissions",
    path: "/role",
    img: roleImg,
  },
  {
    title: "Ticket Management",
    desc: "Assign & track tickets",
    path: "/ticket",
    icon: Ticket,
  },
  {
    title: "Team Management",
    desc: "Teams, leaders & members",
    path: "/team",
    icon: UserCheck,
  },
  {
    title: "Workflows",
    desc: "Automation workflows",
    path: "/work",
    icon: Workflow,
  },
  {
    title: "Orchestration",
    desc: "Execution engine",
    path: "/orchestration",
    icon: Zap,
  },
  {
    title: "AI Insights",
    desc: "ML analytics",
    path:"/ai",
    icon: Brain,
  },
  {
    title: "Monitoring & Analytics",
    desc: "System metrics & Performance",
    path:"/M&A",
    icon: Activity,
  },
  {
    title: "Notifications",
    desc: "Alert management",
    icon: Bell,
    path: "/notification",
    badge: 3,
  },
];
export default function Sidebar({ collapsed, setCollapsed }) {

  const navigate = useNavigate();

  const location = useLocation();

  const unreadCount =
  location.pathname === "/notification" ? 0 : 2;


  const [showLogout, setShowLogout] = useState(false);



  return (
    <div
     className={`fixed top-[72px] left-0 z-40
h-[calc(100vh-72px)]
flex flex-col justify-between
transition-all duration-300
      ${collapsed
  ? "w-[78px] lg:w-[84px] 2xl:w-[95px]"
  : "w-[220px] lg:w-[235px] xl:w-[255px] 2xl:w-[290px]"
}
      bg-white
dark:bg-[#0F172A]
border-r
border-gray-200
dark:border-[#1E293B]
overflow-hidden
shadow-sm
dark:shadow-[0_0_20px_rgba(0,0,0,0.35)]`}
    >
      <div className="flex flex-col justify-between h-full px-1 lg:px-1.5 2xl:px-2 py-1">

        {/* ================= MENU ================= */}
        <div className="flex flex-col gap-[1px] lg:gap-[2px] 2xl:gap-1">

          {menuData.map((item, i) => {
            const Icon = item.icon || null;
            const isActive = location.pathname === item.path;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.05,
                  ease: "easeOut",
                }}
                whileHover={{
                  scale: 1.02,
                  y: -1,
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {

  

  if (item.path) {
    navigate(item.path);
  }
}}

                className={`group flex items-center gap-3 px-3 rounded-xl cursor-pointer transition-all duration-300

${isActive
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_8px_25px_rgba(59,130,246,0.35)]"
                    : "hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 hover:text-white hover:shadow-[0_12px_45px_rgba(59,130,246,0.35)]"
                  }`}
                style={{
                  height: "clamp(38px, 6vh, 46px)"
                }}
              >

                {/* ICON (collapse only) */}
                <motion.div
                  whileHover={{
                    rotate: 4,
                    scale: 1.08,
                  }}
                  whileTap={{
                    scale: 0.92,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCollapsed(!collapsed);
                  }}
                  className={`flex items-center justify-center rounded-xl transition-all duration-300
  ${isActive
                      ? "bg-blue-400/30 text-white"
                      : "bg-gray-100 text-[#2563EB] dark:bg-[#1E293B] dark:text-[#60A5FA] group-hover:bg-blue-500/20 group-hover:text-white group-hover:bg-blue-400/30 group-hover:text-white"
                    }`}
                  style={{
                    width: "30px",
                    height: "30px",
                  }}
                >
                  {item.img ? (
                    <img
                      src={item.img}
                      alt={item.title}
                      className={`
  w-[18px] h-[18px] 2xl:w-[20px] 2xl:h-[20px] object-contain transition-all duration-300
  ${isActive ? "brightness-0 invert" : "group-hover:brightness-0 group-hover:invert"}
`}
                    />
                  ) : (
                    <Icon size={18} strokeWidth={2} />
                  )}
                </motion.div>

                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1 leading-tight"
                    >
                      <p
                        className={`font-['Inter'] text-[12px] lg:text-[13px] 2xl:text-[14px] font-[405] leading-[16px] tracking-[0px]
  ${isActive
                            ? "text-white"
                            : "text-gray-900 dark:text-[#F8FAFC] group-hover:text-white group-hover:text-white"
                          }`}
                      >
                        {item.title}
                      </p>
                     <p
  className={`font-['Inter'] text-[10px] lg:text-[11px] 2xl:text-[12px] font-medium leading-[12px] tracking-[0px] mt-[2px] transition-colors duration-300 whitespace-nowrap overflow-hidden text-ellipsis
  ${isActive ? "text-white/80" : "text-gray-500 dark:text-[#94A3B8] group-hover:text-gray-200 group-hover:text-white/80"}`}
>
  {item.desc}
</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!collapsed && isActive && <ChevronRight size={12} />}

                {item.title === "Notifications" &&
 unreadCount > 0 &&
 !collapsed && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 10,
                    }}
                    className="ml-auto flex items-center justify-center w-[18px] h-[18px] text-[10px] bg-red-500 text-white rounded-full">
                    {unreadCount}
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

       {/* ================= BOTTOM ================= */}
<div className="mt-auto pt-2 2xl:pt-4">

  <div className="flex flex-col gap-1.5 lg:gap-2 2xl:gap-3">

   {/* SETTINGS */}
<motion.div
  whileHover={{ scale: 1.02, y: -1 }}
  whileTap={{ scale: 0.98 }}
  onClick={() => navigate("/settings")}
  className="group flex items-center gap-2.5 px-2 lg:px-2.5 2xl:px-3 rounded-xl cursor-pointer transition-all duration-300
    hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 
    hover:text-white hover:shadow-[0_12px_45px_rgba(59,130,246,0.35)]
    dark:hover:bg-[#1E293B]"
  style={{
    height: "clamp(38px, 4.5vh, 48px)",
  }}
>
  <div
    className="flex items-center justify-center
    w-[30px] h-[30px]
    rounded-xl
    bg-gray-100
    text-blue-600
    dark:bg-[#1E293B]
    dark:text-[#60A5FA]
    transition-all duration-300
    group-hover:bg-blue-400/30
    group-hover:text-white"
  >
    <Settings size={16} />
  </div>

  {!collapsed && (
    <div className="flex-1 leading-[1.05]">
      <p className="text-[12px] lg:text-[13px] leading-[16px] font-medium text-black dark:text-white group-hover:text-white">
        Admin Settings
      </p>

      <p className="text-[10px] lg:text-[11px] text-gray-500 leading-[12px] group-hover:text-white/80">
        System config
      </p>
    </div>
  )}
</motion.div>

    {/* LOGOUT */}
    <motion.div
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => setShowLogout(true)}
      className="group flex items-center gap-2.5 px-2 lg:px-2.5 2xl:px-3 rounded-xl cursor-pointer transition-all duration-300
      border
border-red-500/30

bg-red-50
dark:bg-[#2A1115]

text-red-500

hover:bg-red-600
hover:text-white
hover:shadow-[0_0_15px_rgba(239,68,68,.35)]
      hover:bg-red-500 hover:text-white"
      style={{
        height: "clamp(38px, 4.5vh, 48px)",
      }}
    >
      <div
        className="flex items-center justify-center
        w-[30px] h-[30px]
        rounded-xl bg-red-100

dark:bg-[#3B1218]
dark:text-[#F87171]

group-hover:bg-white/20
group-hover:text-white
        group-hover:bg-white/20 group-hover:text-white transition-all duration-300"
      >
        <LogOut size={16} />
      </div>

      {!collapsed && (
        <div className="flex-1 leading-[1.05]">
          <p className="text-[12px] lg:text-[13px] font-medium group-hover:text-white">
            Logout
          </p>
        </div>
      )}
    </motion.div>

  </div>
</div>
</div>

      <AnimatePresence>
        {showLogout && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white
dark:bg-[#0F172A]
border
dark:border-[#1E293B]
shadow-[0_20px_60px_rgba(0,0,0,.6)] p-6 rounded-2xl shadow-xl w-[440px]"
            >
              <h2 className="text-lg font-semibold text-black dark:text-white">
                Confirm Logout
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Are you sure you want to logout?
              </p>

              <div className="flex justify-end gap-3 mt-5">
                <button
                  onClick={() => setShowLogout(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200
dark:bg-[#1E293B]
dark:text-white
hover:dark:bg-[#334155] text-black dark:text-white"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    setShowLogout(false);
                    navigate("/login");
                  }}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}