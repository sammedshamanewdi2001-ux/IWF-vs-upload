// import { Search, Bell, Sun, Moon, User, LogOut, CircleCheck, ChevronRight, ExternalLink } from "lucide-react";
// import { useState, useEffect, useRef } from "react";
// import logo from "../assets/dashboard/Logo.png";
// import profileImg from "../assets/dashboard/profile.jpg";
// import alertIcon from "../assets/dashboard/pending.png";
// import messageIcon from "../assets/dashboard/notification.png";
// import successIcon from "../assets/dashboard/completed.png";
// import commentIcon from "../assets/dashboard/notification.png";
// import { useNavigate } from "react-router-dom";
// import api from "../utils/axiosConfig";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Topbar({ darkMode, toggleTheme }) {
//   const [open, setOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [statusOpen, setStatusOpen] = useState(false);
//   const [status, setStatus] = useState("Available");
//   // const [showLogout, setShowLogout] = useState(false);
//   const [showLogout, setShowLogout] = useState(false);
//   const [user, setUser] = useState(null);

//   const navigate = useNavigate();
//   const popupRef = useRef(null);
//   const profileRef = useRef(null);

//   const getStatusStyles = (status) => {
//     switch (status) {
//       case "Available":
//         return { text: "text-green-500", dot: "bg-green-500" };
//       case "Offline":
//         return { text: "text-red-500", dot: "bg-red-500" };
//       case "Do not disturb":
//         return { text: "text-gray-500", dot: "bg-gray-500" };
//       case "Be right back":
//         return { text: "text-yellow-500", dot: "bg-yellow-500" };
//       default:
//         return { text: "text-green-500", dot: "bg-green-500" };
//     }
//   };

//   const statusStyle = getStatusStyles(status);

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (
//         popupRef.current &&
//         !popupRef.current.contains(e.target) &&
//         profileRef.current &&
//         !profileRef.current.contains(e.target)
//       ) {
//         setOpen(false);
//         setProfileOpen(false);
//         setStatusOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     const savedStatus = localStorage.getItem("userStatus");
//     if (savedStatus) setStatus(savedStatus);
//   }, []);
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     console.log("TOPBAR USER:", storedUser);

//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const dropdownAnimation = {
//     hidden: { opacity: 0, y: -10, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.25, ease: "easeOut" },
//     },
//     exit: {
//       opacity: 0,
//       y: -10,
//       scale: 0.95,
//       transition: { duration: 0.2, ease: "easeIn" },
//     },
//   };

//   const [notifications, setNotifications] = useState([]);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");

//     console.log("TOPBAR USER:", storedUser);

//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   useEffect(() => {
//     fetchNotifications();
//   }, []);

//   const fetchNotifications = async () => {
//     try {
//       const response = await api.get("/tickets/");

//       console.log("TICKETS:", response.data);

//       const formattedNotifications = response.data.map((ticket) => ({
//         title: ticket.issue_title || "New Ticket",
//         desc: ticket.description || "No Description",
//         time: "Recently",
//         unread: ticket.status !== "Completed",
//         icon:
//           ticket.status === "Completed"
//             ? successIcon
//             : ticket.status === "In Progress"
//               ? messageIcon
//               : alertIcon,
//       }));

//       setNotifications(formattedNotifications);
//     } catch (error) {
//       console.log("Notification fetch error:", error);
//     }
//   };




//   return (
//     <div
//       className={`fixed top-0 left-0 right-0 h-[81px] px-6 flex justify-between items-center z-10 transition-colors duration-300
// rounded-b-[30px]
//         ${darkMode
//           ? "bg-[#101828] border-b border-[#1E293B] text-white"
//           : "bg-white border-b border-gray-200 text-black"
//         }`}
//       style={{ fontFamily: "Inter" }}
//     >
//       <div className="flex items-center gap-[12px] w-[174px] h-[44px]">
//         <img src={logo} className="w-[36px] h-[36px] object-contain rounded-[12px]" alt="logo" />
//         <div className="flex flex-col justify-center leading-none">
//           <p className={`text-[18px] font-semibold ${darkMode ? "text-white" : "text-blue-600"}`}>
//             Support Hub
//           </p>
//           <p className={`text-[12px] mt-2 ${darkMode ? "text-slate-400" : "text-gray-600"}`}>
//             Team Ticketing
//           </p>
//         </div>
//       </div>

//       <div className="flex items-center gap-4">
//         <div className={`relative w-[320px] h-[42px] rounded-[12px] ${darkMode ? "bg-slate-900" : "bg-[#F5F7FB]"}`}>
//           <Search className={`absolute left-3 top-[11px] w-5 h-5 ${darkMode ? "text-slate-500" : "text-gray-400"}`} />
//           <input
//             type="text"
//             placeholder="Search"
//             className={`w-full h-full pl-10 pr-3 rounded-[12px] bg-transparent outline-none text-[14px] ${darkMode ? "text-slate-100 placeholder:text-slate-500 border border-gray-600 " : "text-slate-900 placeholder:text-gray-400 border border-gray-400 "
//               }`}
//           />
//         </div>

//         <button onClick={toggleTheme}>
//           {darkMode ? (
//             <Sun className="text-[#FFB900] drop-shadow-[0_0_6px_rgba(255,185,0,0.6)]" />
//           ) : (
//             <Moon className="text-gray-600" />
//           )}
//         </button>

//         <div className="relative" ref={popupRef}>
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             whileHover={{ scale: 1.05 }}
//             onClick={() => {
//               setOpen(!open);
//               setProfileOpen(false);
//             }}
//             className={`w-[40px] h-[40px] rounded-[12px] flex justify-center items-center relative transition ${darkMode ? "bg-slate-900 hover:bg-slate-800" : "bg-[#F5F7FB] hover:bg-gray-100"
//               }`}
//           >
//             <motion.div animate={open ? { rotate: [0, -10, 10, -5, 5, 0] } : {}} transition={{ duration: 0.4 }}>
//               <Bell size={18} />
//             </motion.div>
//             <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
//           </motion.button>

//           <AnimatePresence>
//             {open && (
//               <motion.div
//                 variants={dropdownAnimation}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className={`absolute right-0 mt-3 w-[380px] rounded-[16px] shadow-xl border z-50 overflow-hidden ${darkMode
//                   ? "bg-[#111827] border-slate-700 text-white"
//                   : "bg-white border-gray-200 text-slate-900"
//                   }`}
//               >
//                 <div
//                   className={`p-4 border-b flex justify-between items-center ${darkMode ? "border-slate-700" : "border-gray-200"
//                     }`}
//                 >
//                   {/* LEFT */}
//                   <div>
//                     <p className={`text-[15px] font-semibold ${darkMode ? "text-white" : "text-slate-900"
//                       }`}>
//                       Notifications
//                     </p>
//                     <p className={`text-[12px] ${darkMode ? "text-slate-400" : "text-gray-500"
//                       }`}>
//                       {notifications.filter((n) => n.unread).length} unread
//                     </p>
//                   </div>

//                   {/* RIGHT */}
//                   <div className="flex items-center gap-3 text-[12px]">

//                     {/* MARK ALL */}
//                     <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">
//                       Mark all read
//                     </span>

//                     {/* VIEW ALL */}
//                     <span
//                       onClick={() => {
//                         navigate("/notifications");
//                         setOpen(false);
//                       }}
//                       className="flex items-center gap-1 text-gray-500 dark:text-slate-400 cursor-pointer hover:underline"
//                     >
//                       View all
//                       <ExternalLink size={12} />
//                     </span>

//                   </div>
//                 </div>
//                 <div>

//                   {notifications.map((n, i) => {


//                     return (
//                       <motion.div
//                         key={i}
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: i * 0.05 }}
//                         className={`flex gap-4 px-4 py-4 border-b relative cursor-pointer transition ${darkMode
//                           ? "border-slate-700 hover:bg-slate-800"
//                           : "border-gray-200 hover:bg-gray-50"
//                           }`}
//                       >

//                         {/* ICON */}
//                         <div
//                           className={`w-10 h-10 rounded-full flex items-center justify-center ${i === 0
//                             ? "bg-blue-100 dark:bg-blue-500/10"
//                             : i === 1
//                               ? "bg-orange-100 dark:bg-orange-500/10"
//                               : i === 2
//                                 ? "bg-green-100 dark:bg-green-500/10"
//                                 : "bg-purple-100 dark:bg-purple-500/10"
//                             }`}
//                         >
//                           <img src={n.icon} className="w-5 h-5 object-contain" alt="" />
//                         </div>

//                         {/* TEXT */}
//                         <div className="flex-1">
//                           <p className={`text-[14px] font-semibold ${darkMode ? "text-white" : "text-slate-900"
//                             }`}>
//                             {n.title}
//                           </p>

//                           <p className={`text-[13px] ${darkMode ? "text-slate-400" : "text-gray-500"
//                             }`}>
//                             {n.desc}
//                           </p>

//                           <p className={`text-[12px] mt-1 ${darkMode ? "text-slate-500" : "text-gray-400"
//                             }`}>
//                             {n.time}
//                           </p>
//                         </div>

//                         {/* 🔵 UNREAD DOT */}
//                         {n.unread && (
//                           <span className="absolute right-4 top-6 w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
//                         )}
//                       </motion.div>
//                     );
//                   })}

//                   {/* FOOTER */}
//                   <div className="text-center py-4">
//                     <span
//                       onClick={() => {
//                         navigate("/notifications");
//                         setOpen(false);
//                       }}
//                       className="text-blue-600 dark:text-blue-400 text-[14px] font-medium cursor-pointer hover:underline"
//                     >
//                       Open Notifications Center →
//                     </span>
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         <div className="relative" ref={profileRef}>
//           <motion.div
//             whileTap={{ scale: 0.96 }}
//             whileHover={{ scale: 1.02 }}
//             onClick={() => {
//               setProfileOpen(!profileOpen);
//               setOpen(false);
//             }}
//             className="flex items-center gap-2 cursor-pointer"
//           >
//             <img src={profileImg} className="w-[30px] h-[30px] rounded-full" alt="profile" />
//             <div>
//               <p className={`text-[14px] font-medium ${darkMode ? "text-white" : "text-slate-900"}`}>
//                 {user?.full_name || "User"}
//               </p>
//               <div className={`flex items-center gap-1 text-[12px] ${statusStyle.text}`}>
//                 <span className={`w-2 h-2 ${statusStyle.dot} rounded-full`}></span>
//                 {status === "Available" ? "Online" : status}
//               </div>
//             </div>
//           </motion.div>

//           <AnimatePresence>
//             {profileOpen && (
//               <motion.div
//                 variants={dropdownAnimation}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className={`absolute right-0 mt-3 w-[280px] rounded-[16px] border shadow-xl z-50 overflow-hidden ${darkMode
//                   ? "bg-[#111827] border-slate-700"
//                   : "bg-white border-gray-200"
//                   }`}
//               >
//                 <div className={`flex items-center gap-3 p-4 border-b ${darkMode ? "border-slate-700" : "border-gray-200"
//                   }`}>
//                   <img src={profileImg} className="w-[44px] h-[44px] rounded-full" alt="profile" />
//                   <div>
//                     <p className={`text-[15px] font-semibold ${darkMode ? "text-white" : "text-slate-900"
//                       }`}>
//                       {user?.full_name || "User"}
//                     </p>
//                     <p className={`text-[12px] ${darkMode ? "text-blue-400" : "text-gray-500"
//                       }`}>
//                       {user?.email || "No Email"}
//                     </p>
//                     <div className={`flex items-center gap-2 text-[12px] mt-1 ${statusStyle.text}`}>
//                       <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`}></span>
//                       {status === "Available" ? "Online" : status}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="py-2">
//                   <div
//                     onClick={() => setStatusOpen(!statusOpen)}
//                     className={`flex justify-between items-center px-4 py-3 cursor-pointer transition ${darkMode ? "hover:bg-slate-800" : "hover:bg-gray-50"
//                       }`}
//                   >
//                     {/* LEFT */}
//                     <div className="flex items-center gap-3">

//                       {/* ✅ ONLY Available → Tick Icon */}
//                       {status === "Available" ? (
//                         <CircleCheck size={20} className="text-green-500" />
//                       ) : (
//                         <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`} />
//                       )}

//                       {/* TEXT */}
//                       <span
//                         className={`text-[15px] font-medium ${status === "Available"
//                           ? "text-green-500"
//                           : statusStyle.text
//                           }`}
//                       >
//                         {status}
//                       </span>
//                     </div>

//                     {/* ✅ CLEAN ARROW */}
//                     <ChevronRight
//                       size={18}
//                       className={darkMode ? "text-slate-400" : "text-gray-400"}
//                     />
//                   </div>
//                   <div
//                     onClick={() => {
//                       navigate("/profile");
//                       setProfileOpen(false);
//                     }}
//                     className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition ${darkMode ? "hover:bg-slate-800" : "hover:bg-gray-50"
//                       }`}
//                   >
//                     <User size={18} className={darkMode ? "text-white" : "text-slate-900"} />
//                     <span className={`text-[14px] ${darkMode ? "text-white" : "text-slate-900"
//                       }`}>View Profile</span>
//                   </div>
//                   <div
//                     onClick={() => {
//                       setShowLogout(true);
//                       setProfileOpen(false);
//                     }}
//                     className={`flex items-center gap-3 px-4 py-3 cursor-pointer font-medium transition ${darkMode ? "text-red-400 hover:bg-red-900/20" : "text-red-500 hover:bg-red-50"
//                       }`}
//                   >
//                     <LogOut size={18} />
//                     <span className="text-[14px]">Logout</span>
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//           {statusOpen && (
//             <div className={`absolute right-0 top-[505%] mt-2 w-[180px] rounded-[12px] shadow-xl border p-2 z-[999] ${darkMode
//               ? "bg-[#111827] border-slate-700"
//               : "bg-white border-gray-200"
//               }`}>
//               {[
//                 { name: "Available", color: "bg-green-500" },
//                 { name: "Offline", color: "bg-red-500" },
//                 { name: "Do not disturb", color: "bg-gray-500" },
//                 { name: "Be right back", color: "bg-yellow-500" },
//               ].map((item, i) => (
//                 <div
//                   key={i}
//                   onClick={() => {
//                     setStatus(item.name);
//                     localStorage.setItem("userStatus", item.name);
//                     window.dispatchEvent(new Event("storage"));
//                     setStatusOpen(false);
//                   }}
//                   className={`flex gap-2 px-2 py-2 rounded cursor-pointer text-[12px] transition ${darkMode
//                     ? "text-white hover:bg-slate-700"
//                     : "text-slate-900 hover:bg-gray-100"
//                     }`}
//                 >
//                   <span className={`w-2 h-2 ${item.color} rounded-full`} />
//                   <span>{item.name}</span>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       <AnimatePresence>
//         {showLogout && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center">

//             {/* BACKDROP */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setShowLogout(false)}
//               className="absolute inset-0 bg-black/50 backdrop-blur-md"
//             />

//             {/* MODAL */}
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 scale: 0.9,
//                 y: 30,
//               }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//                 y: 0,
//               }}
//               exit={{
//                 opacity: 0,
//                 scale: 0.9,
//                 y: 30,
//               }}
//               transition={{
//                 duration: 0.25,
//               }}
//               className="
//           relative
//           w-[500px]

//           bg-white
//           dark:bg-[#111827]

//           border
//           border-[#E5E7EB]
//           dark:border-white/10

//           rounded-[28px]
//           p-8

//           shadow-2xl
//         "
//             >

//               {/* ICON */}
//               <div
//                 className="
//             w-16 h-16
//             rounded-full

//             bg-red-100
//             dark:bg-red-500/15

//             flex items-center justify-center
//             mx-auto
//           "
//               >
//                 <LogOut className="w-8 h-8 text-red-500 dark:text-red-400" />
//               </div>

//               {/* TITLE */}
//               <h2
//                 className="
//             text-[24px]
//             font-bold
//             text-center

//             text-[#111827]
//             dark:text-white

//             mt-5
//           "
//               >
//                 Confirm Logout
//               </h2>

//               {/* SUBTEXT */}
//               <p
//                 className="
//             text-center

//             text-[#6B7280]
//             dark:text-[#9CA3AF]

//             text-[14px]
//             mt-3
//             leading-7
//           "
//               >
//                 Logging out will end your current session.
//                 Are you sure you want to logout?
//               </p>

//               {/* BUTTONS */}
//               <div className="flex gap-4 mt-8">

//                 {/* CANCEL */}
//                 <button
//                   onClick={() => setShowLogout(false)}
//                   className="
//               flex-1
//               h-[54px]

//               rounded-2xl

//               bg-[#F3F4F6]
//               dark:bg-white/5

//               text-[#111827]
//               dark:text-white

//               font-semibold

//               hover:bg-[#E5E7EB]
//               dark:hover:bg-white/10

//               transition-all
//             "
//                 >
//                   Cancel
//                 </button>

//                 {/* LOGOUT */}
//                 <button
//                   onClick={() => {
//                     localStorage.removeItem("user");
//                     localStorage.removeItem("rememberEmail");

//                     navigate("/login");

//                     window.location.reload();
//                   }}
//                   className="
//     flex-1
//     h-[54px]

//     rounded-2xl

//     bg-red-500
//     hover:bg-red-600

//     text-white
//     font-semibold

//     transition-all
//   "
//                 >
//                   Logout
//                 </button>
//               </div>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );


import { Search, Bell, Sun, Moon, User, LogOut, CircleCheck, ChevronRight, ExternalLink, Mail, CheckCheck, BellRing } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import logo from "../assets/dashboard/Logo.png";
import defaultProfileImg from "../assets/dashboard/profile.jpg";
import alertIcon from "../assets/dashboard/pending.png";
import messageIcon from "../assets/dashboard/notification.png";
import successIcon from "../assets/dashboard/completed.png";
import { useNavigate } from "react-router-dom";
import api from "../utils/axiosConfig";
import { motion, AnimatePresence } from "framer-motion";

export default function Topbar({ darkMode, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [status, setStatus] = useState("Available");
  const [showLogout, setShowLogout] = useState(false);
  const [user, setUser] = useState(null);
  const [profileImage, setProfileImage] = useState(defaultProfileImg);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const popupRef = useRef(null);
  const profileRef = useRef(null);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Available":
        return { text: "text-green-500", dot: "bg-green-500" };
      case "Offline":
        return { text: "text-red-500", dot: "bg-red-500" };
      case "Do not disturb":
        return { text: "text-gray-500", dot: "bg-gray-500" };
      case "Be right back":
        return { text: "text-yellow-500", dot: "bg-yellow-500" };
      default:
        return { text: "text-green-500", dot: "bg-green-500" };
    }
  };

  const statusStyle = getStatusStyles(status);

  const clearSearchInput = () => {
    if (searchInputRef.current) {
      searchInputRef.current.value = "";
      setSearchQuery("");
    }
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setOpen(false);
        setProfileOpen(false);
        setStatusOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const savedStatus = localStorage.getItem("userStatus");
    if (savedStatus) setStatus(savedStatus);
  }, []);

  useEffect(() => {
    fetchUserData();
    fetchNotifications();
    fetchUnreadCount();
  }, []);

  useEffect(() => {
    clearSearchInput();

    const timer1 = setTimeout(clearSearchInput, 50);
    const timer2 = setTimeout(clearSearchInput, 100);
    const timer3 = setTimeout(clearSearchInput, 200);
    const timer4 = setTimeout(clearSearchInput, 500);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        clearSearchInput();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("load", clearSearchInput);

    const observer = new MutationObserver(() => {
      if (searchInputRef.current && searchInputRef.current.value !== searchQuery) {
        if (searchInputRef.current.value.includes('@') ||
          (searchInputRef.current.value && !searchQuery)) {
          clearSearchInput();
        }
      }
    });

    if (searchInputRef.current) {
      observer.observe(searchInputRef.current, {
        attributes: true,
        attributeFilter: ['value']
      });
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("load", clearSearchInput);
      observer.disconnect();
    };
  }, []);

  const fetchUserData = async () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);

        if (userData.id) {
          const response = await api.get(`/users/${userData.id}`);
          if (response.data.profile_picture) {
            const imageUrl = `http://localhost:8000/${response.data.profile_picture}`;
            setProfileImage(imageUrl);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await api.get("/notifications/");
      console.log("Notifications received:", response.data);

      const formattedNotifications = response.data.map((notif) => {
        let title = "Notification";
        if (notif.message) {
          if (notif.message.includes("ticket")) {
            title = "Ticket Update";
          } else if (notif.message.includes("Welcome")) {
            title = "Welcome";
          } else {
            title = notif.message.substring(0, 30);
          }
        }

        return {
          id: notif.id,
          title: title,
          desc: notif.message || "New notification",
          time: formatTimeAgo(notif.created_at),
          unread: !notif.is_read,
          icon: messageIcon,
        };
      });

      setNotifications(formattedNotifications);
      setUnreadCount(formattedNotifications.filter(n => n.unread).length);
      console.log("Formatted notifications:", formattedNotifications);
    } catch (error) {
      console.error("Notification fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const response = await api.get("/notifications/unread-count");
      setUnreadCount(response.data.unread_count);
    } catch (error) {
      console.log("Unread count fetch error:", error);
    }
  };

  const formatTimeAgo = (dateString) => {
    if (!dateString) return "Recently";
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour ago`;
    return `${diffDays} day ago`;
  };

  const handleNotificationClick = async (notification) => {
    console.log("Notification clicked:", notification);

    try {
      await api.put(`/notifications/${notification.id}/read`);
      const updatedNotifications = notifications.map(notif =>
        notif.id === notification.id ? { ...notif, unread: false } : notif
      );
      setNotifications(updatedNotifications);
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }

    setOpen(false);
    navigate("/notifications");
  };

  const handleMarkAllRead = async () => {
    console.log("Marking all as read");

    try {
      await api.put("/notifications/mark-all-read");
      const updatedNotifications = notifications.map(notif => ({
        ...notif,
        unread: false
      }));
      setNotifications(updatedNotifications);
      setUnreadCount(0);
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const handleViewAll = () => {
    console.log("Viewing all notifications");
    setOpen(false);
    navigate("/notifications");
  };

  const dropdownAnimation = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.25, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 h-[81px] px-6 flex justify-between items-center z-10 transition-colors duration-300
rounded-b-[30px]
        ${darkMode
          ? "bg-[#101828] border-b border-[#1E293B] text-white"
          : "bg-white border-b border-gray-200 text-black"
        }`}
      style={{ fontFamily: "Inter" }}
    >
      <div className="flex items-center gap-[12px] w-[174px] h-[44px]">
        <img src={logo} className="w-[36px] h-[36px] object-contain rounded-[12px]" alt="logo" />
        <div className="flex flex-col justify-center leading-none">
          <p className={`text-[18px] font-semibold ${darkMode ? "text-white" : "text-blue-600"}`}>
            Support Hub
          </p>
          <p className={`text-[12px] mt-2 ${darkMode ? "text-slate-400" : "text-gray-600"}`}>
            Team Ticketing
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className={`relative w-[320px] h-[42px] rounded-[12px] ${darkMode ? "bg-slate-900" : "bg-[#F5F7FB]"}`}>
          <Search className={`absolute left-3 top-[11px] w-5 h-5 ${darkMode ? "text-slate-500" : "text-gray-400"}`} />
          <input
            ref={searchInputRef}
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            name="search_term"
            id="search_input"
            data-form-type="other"
            data-lpignore="true"
            data-1p-ignore="true"
            className={`w-full h-full pl-10 pr-3 rounded-[12px] bg-transparent outline-none text-[14px] ${darkMode ? "text-slate-100 placeholder:text-slate-500 border border-gray-600" : "text-slate-900 placeholder:text-gray-400 border border-gray-400"
              }`}
            onFocus={(e) => {
              if (e.target.value && (e.target.value.includes('@') || e.target.value.includes('.com'))) {
                e.target.value = '';
                setSearchQuery('');
              }
            }}
          />
        </div>

        <button onClick={toggleTheme}>
          {darkMode ? (
            <Sun className="text-[#FFB900] drop-shadow-[0_0_6px_rgba(255,185,0,0.6)]" />
          ) : (
            <Moon className="text-gray-600" />
          )}
        </button>

        {/* NOTIFICATION BELL - COMPACT DESIGN */}
        <div className="relative" ref={popupRef}>
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setOpen(!open);
              setProfileOpen(false);
              if (!open) {
                fetchNotifications();
                fetchUnreadCount();
              }
            }}
            className={`w-[40px] h-[40px] rounded-[12px] flex justify-center items-center relative transition ${darkMode ? "bg-slate-900 hover:bg-slate-800" : "bg-[#F5F7FB] hover:bg-gray-100"
              }`}
          >
            <BellRing size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold px-1">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </motion.button>

          <AnimatePresence>
            {open && (
              <motion.div
                variants={dropdownAnimation}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={`absolute right-0 mt-2 w-[320px] rounded-xl shadow-lg border overflow-hidden z-50 ${darkMode
                  ? "bg-[#0F172A] border-slate-700"
                  : "bg-white border-gray-100"
                  }`}
              >
                {/* Compact Header */}
                <div className={`px-4 py-2.5 border-b flex justify-between items-center ${darkMode ? "border-slate-700" : "border-gray-100"}`}>
                  <div>
                    <h3 className={`text-[13px] font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>
                      Notifications
                    </h3>
                    <p className={`text-[10px] mt-0.5 ${darkMode ? "text-slate-400" : "text-gray-400"}`}>
                      {unreadCount} unread
                    </p>
                  </div>
                  <button
                    onClick={handleMarkAllRead}
                    className={`text-[10px] font-medium px-2 py-1 rounded-md transition ${darkMode
                      ? "text-blue-400 hover:bg-slate-800"
                      : "text-blue-600 hover:bg-blue-50"
                      }`}
                  >
                    Mark all read
                  </button>
                </div>

                {/* Compact Notifications List */}
                <div
                  className="max-h-[350px] overflow-y-auto"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  <style>{`
            .max-h-\\[350px\\]::-webkit-scrollbar {
              display: none;
            }
          `}</style>

                  {loading ? (
                    <div className="flex justify-center py-6">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="text-center py-8">
                      <BellRing size={24} className={`mx-auto mb-2 ${darkMode ? "text-slate-600" : "text-gray-300"}`} />
                      <p className={`text-[11px] ${darkMode ? "text-slate-400" : "text-gray-500"}`}>
                        No notifications
                      </p>
                    </div>
                  ) : (
                    notifications.slice(0, 5).map((n, i) => (
                      <motion.div
                        key={n.id || i}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.02 }}
                        onClick={() => handleNotificationClick(n)}
                        className={`px-4 py-2.5 border-b cursor-pointer transition ${n.unread
                          ? darkMode
                            ? "bg-slate-800/30 hover:bg-slate-800/50"
                            : "bg-blue-50/30 hover:bg-blue-50"
                          : darkMode
                            ? "hover:bg-slate-800/30"
                            : "hover:bg-gray-50"
                          } ${darkMode ? "border-slate-700" : "border-gray-100"}`}
                      >
                        <div className="flex gap-2.5">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${n.unread
                            ? darkMode ? "bg-blue-500/20" : "bg-blue-100"
                            : darkMode ? "bg-slate-800" : "bg-gray-100"
                            }`}>
                            <Mail size={12} className={
                              n.unread
                                ? "text-blue-500"
                                : darkMode ? "text-slate-500" : "text-gray-400"
                            } />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <p className={`text-[11px] font-medium truncate ${n.unread
                                ? darkMode ? "text-white" : "text-gray-900"
                                : darkMode ? "text-slate-400" : "text-gray-500"
                                }`}>
                                {n.title}
                              </p>
                              {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"></span>}
                            </div>
                            <p className={`text-[10px] mt-0.5 line-clamp-2 ${darkMode ? "text-slate-400" : "text-gray-500"
                              }`}>
                              {n.desc}
                            </p>
                            <p className={`text-[9px] mt-0.5 ${darkMode ? "text-slate-500" : "text-gray-400"}`}>
                              {n.time}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {/* Compact Footer */}
                {notifications.length > 0 && (
                  <div className={`px-4 py-2 border-t text-center ${darkMode ? "border-slate-700" : "border-gray-100"}`}>
                    <button
                      onClick={handleViewAll}
                      className={`text-[10px] font-medium ${darkMode ? "text-blue-400" : "text-blue-600"} hover:underline`}
                    >
                      View all
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Section (unchanged) */}
        <div className="relative" ref={profileRef}>
          <motion.div
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              setProfileOpen(!profileOpen);
              setOpen(false);
            }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img
              src={profileImage}
              className="w-[30px] h-[30px] rounded-full object-cover"
              alt="profile"
            />
            <div>
              <p className={`text-[14px] font-medium ${darkMode ? "text-white" : "text-slate-900"}`}>
                {user?.full_name || "User"}
              </p>
              <div className={`flex items-center gap-1 text-[12px] ${statusStyle.text}`}>
                <span className={`w-2 h-2 ${statusStyle.dot} rounded-full`}></span>
                {status === "Available" ? "Online" : status}
              </div>
            </div>
          </motion.div>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                variants={dropdownAnimation}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={`absolute right-0 mt-3 w-[280px] rounded-[16px] border shadow-xl z-50 overflow-hidden ${darkMode
                  ? "bg-[#111827] border-slate-700"
                  : "bg-white border-gray-200"
                  }`}
              >
                <div className={`flex items-center gap-3 p-4 border-b ${darkMode ? "border-slate-700" : "border-gray-200"
                  }`}>
                  <img
                    src={profileImage}
                    className="w-[44px] h-[44px] rounded-full object-cover"
                    alt="profile"
                  />
                  <div>
                    <p className={`text-[15px] font-semibold ${darkMode ? "text-white" : "text-slate-900"
                      }`}>
                      {user?.full_name || "User"}
                    </p>
                    <p className={`text-[12px] ${darkMode ? "text-blue-400" : "text-gray-500"
                      }`}>
                      {user?.email || "No Email"}
                    </p>
                    <div className={`flex items-center gap-2 text-[12px] mt-1 ${statusStyle.text}`}>
                      <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`}></span>
                      {status === "Available" ? "Online" : status}
                    </div>
                  </div>
                </div>
                <div className="py-2">
                  <div
                    onClick={() => setStatusOpen(!statusOpen)}
                    className={`flex justify-between items-center px-4 py-3 cursor-pointer transition ${darkMode ? "hover:bg-slate-800" : "hover:bg-gray-50"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {status === "Available" ? (
                        <CircleCheck size={20} className="text-green-500" />
                      ) : (
                        <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`} />
                      )}
                      <span
                        className={`text-[15px] font-medium ${status === "Available"
                          ? "text-green-500"
                          : statusStyle.text
                          }`}
                      >
                        {status}
                      </span>
                    </div>
                    <ChevronRight
                      size={18}
                      className={darkMode ? "text-slate-400" : "text-gray-400"}
                    />
                  </div>
                  <div
                    onClick={() => {
                      navigate("/profile");
                      setProfileOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition ${darkMode ? "hover:bg-slate-800" : "hover:bg-gray-50"
                      }`}
                  >
                    <User size={18} className={darkMode ? "text-white" : "text-slate-900"} />
                    <span className={`text-[14px] ${darkMode ? "text-white" : "text-slate-900"
                      }`}>View Profile</span>
                  </div>
                  <div
                    onClick={() => {
                      setShowLogout(true);
                      setProfileOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 cursor-pointer font-medium transition ${darkMode ? "text-red-400 hover:bg-red-900/20" : "text-red-500 hover:bg-red-50"
                      }`}
                  >
                    <LogOut size={18} />
                    <span className="text-[14px]">Logout</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {statusOpen && (
            <div className={`absolute right-0 top-[505%] mt-2 w-[180px] rounded-[12px] shadow-xl border p-2 z-[999] ${darkMode
              ? "bg-[#111827] border-slate-700"
              : "bg-white border-gray-200"
              }`}>
              {[
                { name: "Available", color: "bg-green-500" },
                { name: "Offline", color: "bg-red-500" },
                { name: "Do not disturb", color: "bg-gray-500" },
                { name: "Be right back", color: "bg-yellow-500" },
              ].map((item, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setStatus(item.name);
                    localStorage.setItem("userStatus", item.name);
                    window.dispatchEvent(new Event("storage"));
                    setStatusOpen(false);
                  }}
                  className={`flex gap-2 px-2 py-2 rounded cursor-pointer text-[12px] transition ${darkMode
                    ? "text-white hover:bg-slate-700"
                    : "text-slate-900 hover:bg-gray-100"
                    }`}
                >
                  <span className={`w-2 h-2 ${item.color} rounded-full`} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogout && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogout(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-md"
            />
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              transition={{
                duration: 0.25,
              }}
              className="relative w-[500px] bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-white/10 rounded-[28px] p-8 shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/15 flex items-center justify-center mx-auto">
                <LogOut className="w-8 h-8 text-red-500 dark:text-red-400" />
              </div>
              <h2 className="text-[24px] font-bold text-center text-[#111827] dark:text-white mt-5">
                Confirm Logout
              </h2>
              <p className="text-center text-[#6B7280] dark:text-[#9CA3AF] text-[14px] mt-3 leading-7">
                Logging out will end your current session.
                Are you sure you want to logout?
              </p>
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setShowLogout(false)}
                  className="flex-1 h-[54px] rounded-2xl bg-[#F3F4F6] dark:bg-white/5 text-[#111827] dark:text-white font-semibold hover:bg-[#E5E7EB] dark:hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    localStorage.removeItem("rememberEmail");
                    navigate("/login");
                    window.location.reload();
                  }}
                  className="flex-1 h-[54px] rounded-2xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-all"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}