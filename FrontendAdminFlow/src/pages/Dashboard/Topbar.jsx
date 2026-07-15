import {
  Bell,
  Moon,
  Sun,
  Search,
  User,
  Shield,
  LogOut,
  CheckCircle2,
  MessageSquare,
  Ticket, SquareArrowOutUpRight,
} from "lucide-react";


import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const FALLBACK_PROFILE_IMAGE = "/src/assets/dashboard/comment2.jpg";

export default function Topbar() {

  const [dark, setDark] = useState(false);
  const [adminProfile, setAdminProfile] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadAdminProfile = () => {
      try {
        setAdminProfile(JSON.parse(localStorage.getItem("adminUser") || "null"));
      } catch {
        setAdminProfile(null);
      }
    };

    loadAdminProfile();
    window.addEventListener("storage", loadAdminProfile);
    window.addEventListener("adminProfileUpdated", loadAdminProfile);

    return () => {
      window.removeEventListener("storage", loadAdminProfile);
      window.removeEventListener("adminProfileUpdated", loadAdminProfile);
    };
  }, []);

  const displayName = adminProfile?.full_name || adminProfile?.name || "Admin";
  const displayEmail = adminProfile?.email || "";
  const displayRole = adminProfile?.role === "super_admin" ? "Admin" : adminProfile?.role || "Admin";
  const imagePath = adminProfile?.profile_picture || adminProfile?.image;
  const profileImage = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `${API_BASE_URL}/${imagePath}`
    : FALLBACK_PROFILE_IMAGE;

useEffect(() => {
  const updateTheme = () => {
    const isDark = localStorage.getItem("theme") === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  };

  updateTheme();

  window.addEventListener("storage", updateTheme);

  return () => {
    window.removeEventListener("storage", updateTheme);
  };
}, []);

useEffect(() => {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
}, [dark]);


  const [openNotif, setOpenNotif] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New ticket assigned",
      desc: 'Sarah Johnson assigned you a ticket: "Dashboard"',
      time: "2h ago",
      unread: true,
      icon: "ticket",
    },
    {
      id: 2,
      title: "Ticket status updated",
      desc: "Sync issues with large files moved to In Progress",
      time: "2h ago",
      unread: true,
      icon: "search",
    },
    {
      id: 3,
      title: "Ticket resolved",
      desc: "SMS verification not working has been marked as resolved",
      time: "4h ago",
      unread: false,
      icon: "success",
    },
    {
      id: 4,
      title: "New comment",
      desc: "Michael Chen commented on your ticket",
      time: "6h ago",
      unread: false,
      icon: "comment",
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const toggleDark = () => {
    setDark((prev) => !prev);
  };

  const [openProfile, setOpenProfile] = useState(false);

  const [showLogout, setShowLogout] = useState(false);

  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const routes = [
      { keywords: ["ticket", "tickets", "issue", "bug", "support"], path: "/ticket" },
      { keywords: ["workflow", "workflows", "automation", "process"], path: "/work" },
      { keywords: ["user", "users", "member", "team"], path: "/users" },
      { keywords: ["role", "roles", "permission", "permissions"], path: "/role" },
      { keywords: ["ai", "insight", "insights"], path: "/ai" },
      { keywords: ["notification", "notifications"], path: "/notification" },
      { keywords: ["profile", "account"], path: "/profile" },
      { keywords: ["setting", "settings"], path: "/settings" },
      { keywords: ["orchestration"], path: "/orchestration" },
      { keywords: ["monitor", "analytics", "report", "reports"], path: "/M&A" },
    ];

    const matchedRoute = routes.find(({ keywords }) =>
      keywords.some((keyword) => query.includes(keyword))
    );

    navigate(matchedRoute?.path || "/dashboard");
    setSearchQuery("");
  };

  return (
    <>
      {/* ================= TOPBAR ================= */}
      <div className="fixed top-0 left-[0px] w-full z-50 h-[72px] flex items-center justify-between pl-2 pr-6 xl:pr-12 2xl:pr-24 bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-[#334155]">

        {/* LEFT */}
        <div className="flex items-center gap-2 cursor-pointer ml-0 sm:ml-0 lg:ml-0 2xl:ml-0">
          <img
            src="/src/assets/dashboard/logo.png"
            alt="logo"
            className="w-10 h-10 object-contain"
          />

          <div>
            <h1 className="text-[18px] font-semibold text-blue-600">
              Support Hub
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Team Ticketing
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">


          <form onSubmit={handleSearch} className="hidden md:block relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search tickets, workflows, users..."
              className="w-[220px] xl:w-[280px] h-[40px] pl-9 pr-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0F172A] text-sm text-gray-700 dark:text-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="sr-only">
              Search
            </button>
          </form>

          {/* DARK MODE */}
          <motion.button
            onClick={toggleDark}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.08 }}
            animate={{ rotate: dark ? 180 : 0 }}
            transition={{ duration: 0.35 }}
            className="
w-[44px]
h-[44px]

rounded-2xl

flex
items-center
justify-center

bg-gray-100
dark:bg-[#1E293B]

border
border-gray-200
dark:border-[#334155]

shadow-sm

hover:bg-blue-50
dark:hover:bg-[#334155]

transition-all
duration-300
"
          >
            {dark ? (
              <Sun
                size={20}
                className="text-amber-500"
              />
            ) : (

              <Moon
                size={20}
                className="text-cyan-400"
              />
            )}
          </motion.button>

          {/* NOTIFICATION */}
          <div className="relative">
            <button
              onClick={() => setOpenNotif(!openNotif)}
              className="
w-[44px]
h-[44px]

rounded-2xl

flex
items-center
justify-center

bg-gray-100
dark:bg-[#111827]

border
border-gray-200
dark:border-[#334155]

hover:bg-blue-50
dark:hover:bg-[#1E293B]

transition-all
duration-300
">
              <Bell
                size={18}
                className="
text-gray-700
dark:text-slate-300
"
              />
            </button>

            {/* Badge */}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[24px] h-[24px] px-1 flex items-center justify-center bg-red-600 text-white text-[10px] font-semibold rounded-full border-2 border-white dark:border-[#0F172A]">
                {unreadCount}
              </span>
            )}



            {/* ================= Notification POPUP ================= */}

          <AnimatePresence>
  {openNotif && (
    <>
      {/* OVERLAY */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={() => setOpenNotif(false)}
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40"
      />

      {/* POPUP */}
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        className="
          fixed z-50
          top-[72px] right-[20px]
          w-[90%] sm:w-[340px] xl:w-[380px]
          bg-white dark:bg-[#0F172A]
          rounded-[16px]
          border border-gray-200 dark:border-gray-700
          shadow-[0_20px_50px_rgba(0,0,0,0.15)]
          overflow-hidden
        "
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h2 className="text-[18px] font-semibold text-[#111827] dark:text-white">
              Notifications
            </h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              {unreadCount} unread
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* MARK ALL READ */}
            <button
              onClick={() => {
                setNotifications((prev) =>
                  prev.map((n) => ({
                    ...n,
                    unread: false,
                  }))
                );
              }}
              className="text-[11px] font-medium text-[#2563EB] hover:underline"
            >
              Mark all read
            </button>

            {/* VIEW ALL */}
            <button
              onClick={() => {
                setOpenNotif(false);
                navigate("/notification");
              }}
              className="
                flex items-center gap-1
                text-[11px]
                text-gray-500 dark:text-gray-400
                hover:text-[#2563EB]
                transition
              "
            >
              View all
              <SquareArrowOutUpRight size={11} />
            </button>
          </div>
        </div>

        {/* LIST */}
        <div className="max-h-[350px] overflow-y-auto">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`
                flex gap-2.5 px-4 py-3 border-b border-gray-100 dark:border-gray-700
                transition
                ${item.unread
                  ? "bg-[#F8FAFC] dark:bg-[#1E293B]"
                  : "bg-white dark:bg-[#0F172A]"
                }
              `}
            >
              {/* ICON */}
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center shrink-0
                  ${item.icon === "ticket"
                    ? "bg-blue-100 dark:bg-blue-500/20"
                    : item.icon === "search"
                      ? "bg-orange-100 dark:bg-orange-500/20"
                      : item.icon === "success"
                        ? "bg-green-100 dark:bg-green-500/20"
                        : "bg-purple-100 dark:bg-purple-500/20"
                  }
                `}
              >
                {item.icon === "ticket" && (
                  <Search size={15} className="text-[#2563EB] dark:text-blue-400" />
                )}
                {item.icon === "search" && (
                  <MessageSquare size={15} className="text-orange-500 dark:text-orange-400" />
                )}
                {item.icon === "success" && (
                  <CheckCircle2 size={15} className="text-green-500 dark:text-green-400" />
                )}
                {item.icon === "comment" && (
                  <MessageSquare size={15} className="text-purple-500 dark:text-purple-400" />
                )}
              </div>

              {/* CONTENT */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-[13px] font-semibold text-[#111827] dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-[11px] leading-[16px] text-gray-500 dark:text-gray-400 mt-0.5">
                      {item.desc}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1.5">
                      {item.time}
                    </p>
                  </div>
                  {item.unread && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5"></span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
       <div
  onClick={() => {
    setOpenNotif(false);
    navigate("/notification");
  }}
  className="
    h-[44px]
    flex items-center justify-center gap-2
    text-[#2563EB]
    text-[12px]
    font-medium
    cursor-pointer
    border-t border-gray-100 dark:border-gray-700
    hover:bg-gray-50 dark:bg-[#0F172A] dark:hover:bg-[#111827]
    transition
  "
>
  <ArrowLeft size={14} />
  Open Notifications Center
</div>
      </motion.div>
    </>
  )}
</AnimatePresence>
</div>


          {/* PROFILE */}
          <div className="relative">

            {/* CLICK AREA */}
            <div
              onClick={() => setOpenProfile(!openProfile)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={profileImage}
                className="
    w-[34px]
    h-[34px]
    rounded-full
    object-cover
    border
    border-gray-300
    dark:border-[#334155]
    shadow-sm
    dark:shadow-none
  "
              />

              <div className="hidden sm:block">
                <p className="
text-sm
font-semibold

text-gray-900
dark:text-white
">
                  {displayName}
                </p>
                <p className="text-xs text-gray-400">{displayRole}</p>
              </div>
            </div>

            {/* ================= PROFILE POPUP ================= */}
            <AnimatePresence>
              {openProfile && (
                <>
                  {/* OVERLAY */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-40"
                    onClick={() => setOpenProfile(false)}
                  />

                  {/* POPUP */}
                  <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 8, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="
    absolute right-0 top-[52px]
    w-[260px]
    bg-white dark:bg-[#0F172A]
    rounded-2xl
    shadow-[0_10px_40px_rgba(0,0,0,0.15)]
    border border-gray-200 dark:border-gray-700
    z-50
    overflow-hidden
  "
                  >

                    {/* HEADER */}
                    <div className="flex items-center gap-3 px-4 py-4">
                      <img
                        src={profileImage}
                        className="w-10 h-10 rounded-full object-cover"
                      />

                      <div>
                        <p className="text-[15px] font-semibold text-gray-900 dark:text-white">
                          {displayName}
                        </p>
                        <p className="text-[13px] text-blue-500">
                          {displayEmail}
                        </p>
                      </div>
                    </div>

                    {/* DIVIDER */}
                    <div className="h-px bg-gray-200 dark:bg-gray-700" />

                    {/* MENU */}
                    <div className="flex flex-col">

                      {/* VIEW PROFILE */}
                      <div
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/profile");
                        }}
                        className="flex items-center gap-3 px-4 h-[40px] cursor-pointer hover:bg-blue-100 dark:hover:bg-[#1F2937] transition"
                      >
                        <User size={18} className="text-blue-500" />
                        <span className="text-[15px] text-gray-700 dark:text-gray-200">
                          View Profile
                        </span>
                      </div>

                      {/* SETTINGS */}
                      <div
                        onClick={() => {
                          setOpenProfile(false);
                          navigate("/settings");
                        }}
                        className="
    flex items-center gap-3 px-4 h-[40px]
    cursor-pointer
    hover:bg-gray-100
    dark:hover:bg-[#1F2937]
    transition
  ">
                        <Shield size={18} className="text-blue-500" />

                        <span className="text-[15px] text-gray-700 dark:text-gray-200">
                          Admin Settings
                        </span>
                      </div>

                      {/* LOGOUT */}
                      <div
  onClick={() => {
    setOpenProfile(false);
    setShowLogout(true);
  }}
  className="flex items-center gap-3 px-4 h-[40px] cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 transition"
>
   <LogOut size={18} className="text-red-500" />
                        <span className="text-[15px] text-red-500 font-medium">
                          Logout
                        </span>
                      </div>

                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
<AnimatePresence>
  {showLogout && (
    <>
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setShowLogout(false)}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 flex items-center justify-center z-[60]"
      >
        <div className="w-[440px] rounded-2xl bg-white dark:bg-[#0F172A] border border-gray-200 dark:border-[#1E293B] shadow-[0_20px_60px_rgba(0,0,0,.45)] p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Confirm Logout
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Are you sure you want to logout?
          </p>

          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setShowLogout(false)}
              className="px-4 py-2 rounded-xl border border-gray-200 dark:border-[#334155] bg-gray-100 dark:bg-[#1E293B] text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-[#334155] transition"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                setShowLogout(false);
                navigate("/login");
              }}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white transition"
            >
              Logout
            </button>
          </div>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>
      {/* SPACER (IMPORTANT for fixed header) */}
      <div className="h-[72px]" />
    </>
  );
}
