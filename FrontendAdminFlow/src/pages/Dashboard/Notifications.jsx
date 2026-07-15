import { motion } from "framer-motion";
void motion;
import {
  Bell,
  Mail,
  Info,
  Files,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Users,
  Workflow,
  Cpu,
  Clock,
  ArrowRight, CircleAlert, CircleCheck, Network
} from "lucide-react";

import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New workflow triggered",
      desc: "Invoice Processing workflow started automatically via scheduled trigger.",
      time: "2 min ago",
      unread: true,
      type: "info",
      icon: Info,
      bg: "bg-[#EAF2FF] dark:bg-[#172554]/30",
      link: "Execution History",
      route: "/work",
      tags: [
        { label: "Info", type: "info" },
        { label: "Workflow", type: "workflow", icon: Workflow },
      ],
    },
    {
      id: 2,
      title: "SLA Breach Risk",
      desc: "Ticket #1047 is approaching its SLA deadline — 12 minutes remaining.",
      time: "15 min ago",
      unread: true,
      type: "warning",
      icon: AlertTriangle,
      bg: "bg-[#FFF6E6] dark:bg-[#3A2E12]/40",
      link: "SLA Tracking",
      route: "/ticket",
      tags: [
        { label: "Warning", type: "warning" },
        { label: "SLA", type: "sla", icon: Clock },
      ],
    },
    {
      id: 3,
      title: "Workflow completed",
      desc: "Data sync workflow completed successfully. 1,248 records processed.",
      time: "1 hr ago",
      unread: true,
      type: "success",
      icon: CheckCircle,
      bg: "bg-[#E6F7F0] dark:bg-[#0F2F24]/40",
      link: "Execution History",
      route: "/work",
      tags: [
        { label: "Success", type: "success" },
        { label: "Workflow", type: "workflow", icon: Workflow },
      ],
    },
    {
      id: 4,
      title: "API integration failed",
      desc: "Slack connector authentication failed. Access token may have expired.",
      time: "2 hr ago",
      unread: false,
      type: "error",
      icon: XCircle,
      bg: "bg-white dark:bg-[#0F172A]",
      link: "API Integrations",
      route: "/settings",
      tags: [
        { label: "Error", type: "error" },
        { label: "API", type: "api", icon: Network },
      ],
    },
    {
      id: 5,
      title: "API rate limit warning",
      desc: "Salesforce connector is at 82% of its daily API rate limit.",
      time: "2 days ago",
      unread: false,
      type: "info",
      icon: Info,
      bg: "bg-white dark:bg-[#0F172A]",
      link: "API Integrations",
      route: "/settings",
      tags: [
        { label: "Info", type: "info" },
        { label: "API", type: "api", icon: Network },
      ],
    },
    {
      id: 6,
      title: "New team member joined",
      desc: "Riley Park has joined the Customer Support team as a Support Agent.",
      time: "3 hr ago",
      unread: false,
      type: "info",
      icon: Info,
      bg: "bg-white dark:bg-[#0F172A]",
      link: "User Management",
      route: "/users",
      tags: [
        { label: "Info", type: "info" },
        { label: "User", type: "user", icon: Users },
      ],
    },
    {
      id: 7,
      title: "Workflow updated",
      desc: "AI Decision node updated in the Order Routing workflow by Marcus Webb.",
      time: "5 hr ago",
      unread: false,
      type: "info",
      icon: Info,
      bg: "bg-white dark:bg-[#0F172A]",
      link: "Workflow Builder",
      route: "/work",
      tags: [
        { label: "Info", type: "info" },
        { label: "Workflow", type: "workflow", icon: Workflow },
      ],
    },
    {
      id: 8,
      title: "High system load detected",
      desc: "CPU usage exceeded 85% threshold on the workflow execution cluster.",
      time: "6 hr ago",
      unread: true,
      type: "warning",
      icon: AlertTriangle,
      bg: "bg-[#FFF6E6] dark:bg-[#3A2E12]/40",
      link: "System Analytics",
      route: "/M&A",
      tags: [
        { label: "Warning", type: "warning" },
        { label: "System", type: "system", icon: Cpu },
      ],
    },
    {
      id: 9,
      title: "Workflow execution failed",
      desc: "Order Fulfillment workflow failed at Step 3: Payment Gateway timeout.",
      time: "10 hr ago",
      unread: false,
      type: "error",
      icon: XCircle,
      bg: "bg-white dark:bg-[#0F172A]",
      link: "Debug Logs",
      route: "/work",
      tags: [
        { label: "Error", type: "error" },
        { label: "Workflow", type: "workflow", icon: Workflow },
      ],
    },
  ]);

  const cards = [
    {
      title: "Total",
      value: notifications.length,
      icon: <Files className="text-blue-600" />,
      bg: "bg-blue-100",
    },
    {
      title: "Unread",
      value: notifications.filter((n) => n.unread).length,
      icon: <Mail className="text-orange-500" />,
      bg: "bg-orange-100",
    },
    {
      title: "Warning",
      value: notifications.filter((n) => n.type === "warning").length,
      icon: <CircleAlert className="text-red-500" />,
      bg: "bg-red-100",
    },
    {
      title: "Success",
      value: notifications.filter((n) => n.type === "success").length,
      icon: <CircleCheck className="text-green-500" />,
      bg: "bg-green-100",
    },
  ];

  const scrollRef = useRef(null);
  const [thumbTop, setThumbTop] = useState(0);
  const [thumbHeight, setThumbHeight] = useState(80);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const arrowSize = 16;      // each arrow
    const padding = 12;        // track inner padding (top + bottom)
    const totalOffset = arrowSize * 2 + padding;

    const trackHeight = el.clientHeight - totalOffset;

    const maxScroll = el.scrollHeight - el.clientHeight;
    const scrollRatio = maxScroll > 0 ? el.scrollTop / maxScroll : 0;

    // 🔥 SMALLER + CONSISTENT
    const thumbH = Math.max(
      (el.clientHeight / el.scrollHeight) * trackHeight,
      40
    );

    // 🔥 CORRECT POSITION
    let top = scrollRatio * (trackHeight - thumbH);

    // 🔥 HARD CLAMP (IMPORTANT)
    top = Math.max(0, Math.min(top, trackHeight - thumbH));

    setThumbHeight(thumbH);
    setThumbTop(top);
  };

  const scrollStep = 80;

  const scrollUp = () => {
    scrollRef.current?.scrollBy({
      top: -scrollStep,
      behavior: "smooth",
    });
  };

  const scrollDown = () => {
    scrollRef.current?.scrollBy({
      top: scrollStep,
      behavior: "smooth",
    });
  };


  const [selectedItems, setSelectedItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const readCount = notifications.filter((n) => !n.unread).length;

  const filteredNotifications = notifications.filter((n) => {
    const matchesFilter =
      activeFilter === "All"
        ? true
        : activeFilter === "Unread"
          ? n.unread
          : n.tags.some((tag) => tag.label.toLowerCase() === activeFilter.toLowerCase());

    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      [n.title, n.desc, n.link, ...n.tags.map((tag) => tag.label)]
        .join(" ")
        .toLowerCase()
        .includes(query);

    return matchesFilter && matchesSearch;
  });

  const toggleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const toggleSelectAllVisible = () => {
    const visibleIds = filteredNotifications.map((n) => n.id);
    const allVisibleSelected = visibleIds.every((id) => selectedItems.includes(id));

    if (allVisibleSelected) {
      setSelectedItems((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedItems((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const deleteSelected = () => {
    setNotifications((prev) => prev.filter((n) => !selectedItems.includes(n.id)));
    setSelectedItems([]);
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    setSelectedItems([]);
  };

  const clearReadNotifications = () => {
    setNotifications((prev) => prev.filter((n) => n.unread));
    setSelectedItems([]);
  };

  const markOneAsRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const handleNotificationClick = (notification) => {
    markOneAsRead(notification.id);
    if (notification.route) {
      navigate(notification.route);
    }
  };

  return (
    <>
      <style>
        {`
  /* Chrome, Edge, Safari */
  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }

  /* Firefox */
  .hide-scrollbar {
    scrollbar-width: none;
  }
`}
      </style>

      <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  className="p-0 xl:p-0 w-full"
>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
        <h1 className="text-2xl xl:text-3xl font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
            <Bell className="text-blue-600" />
            Notifications
          </h1>
          <p className="font-medium text-gray-900 dark:text-gray-100">
            Get real-time updates on all important activities
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
          {cards.map((card, i) => (
           <motion.div
  key={i}
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.5,
    delay: i * 0.08,
    ease: "easeOut",
  }}
  whileHover={{
    y: -8,
    scale: 1.04,
    boxShadow:
      "0px 15px 35px rgba(59,130,246,0.15)",
  }}
  whileTap={{ scale: 0.98 }}
  className="bg-white dark:bg-[#0F172A] border dark:border-[#1E293B] rounded-2xl p-5 shadow-sm flex justify-between items-center"
  >
              <div>
                <p className="text-2xl font-bold text-gray-500 dark:text-gray-200">{card.value}</p>
                <p className="text-green-500 text-sm">{card.title}</p>
              </div>
              <motion.div
  animate={{
    y: [0, -4, 0],
  }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className={`w-12 h-12 flex items-center justify-center rounded-xl ${card.bg}`}
>
                {card.icon}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* MAIN CONTAINER */}
        <div className="bg-white dark:bg-[#0F172A] border dark:border-[#1E293B] rounded-2xl shadow-sm overflow-hidden">
          {/* SEARCH + FILTER */}
          <div className="flex flex-wrap gap-3 items-center p-4 border-b dark:border-[#1E293B]">
            <motion.input
              whileTap={{ scale: 1.01 }}
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search notifications..."
              className="flex-1 min-w-[200px] px-4 py-2 border dark:border-[#1E293B] bg-white dark:bg-[#0F172A] text-gray-900 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            {["All", "Unread", "Workflow", "SLA", "API", "User", "System"].map(
              (btn, i) => (
                <motion.button
  whileHover={{
    scale: 1.06,
    y: -2,
  }}
  whileTap={{
    scale: 0.95,
  }}
                  key={i}
                  onClick={() => setActiveFilter(btn)}
                  className={`px-4 py-1.5 rounded-full text-sm transition ${activeFilter === btn
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 dark:bg-[#111827] dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#1E293B]"
                    }`}
                >
                  {btn}
              </motion.button>
              )
            )}
          </div>


          {/* SELECT BAR */}
          <div className="flex items-center gap-2 px-4 py-2 border-b dark:border-[#1E293B] text-sm">
            <input
              type="checkbox"
              checked={filteredNotifications.length > 0 && filteredNotifications.every((notification) => selectedItems.includes(notification.id))}
              onChange={toggleSelectAllVisible}
              className="w-4 h-4 appearance-none border border-gray-400 rounded checked:bg-black checked:border-black relative cursor-pointer before:content-['✔'] before:absolute before:text-white before:text-[10px] before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:opacity-0 checked:before:opacity-100"
            />

            <span className="text-gray-500 dark:text-gray-400">
              Select all {filteredNotifications.length}
            </span>

            {selectedItems.length > 0 && (
              <button onClick={deleteSelected} className="ml-auto text-red-500 font-medium">
                Delete All
              </button>
            )}
          </div>



          {/* NOTIFICATIONS LIST */}
          <div className="relative overflow-hidden">

            {/* SCROLL CONTENT */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="max-h-[500px] overflow-y-scroll pr-6 scroll-smooth hide-scrollbar"
            >
              {filteredNotifications.map((n, i) => {
                const Icon = n.icon;

                return (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.05,
                    }}
                    whileHover={{
                      backgroundColor: "rgba(59,130,246,0.04)",
                      x: 4,
                    }}
                    onClick={() => handleNotificationClick(n)}
                    className={`flex items-start gap-4 px-4 py-4 border-b border-gray-200 dark:border-[#1E293B] ${n.bg} cursor-pointer`}
                  >
                    {/* LEFT SIDE */}
                    <div className="flex items-start gap-2 pt-1">
                      {n.unread && (
                        <motion.div
  className="w-2 h-2 bg-blue-600 rounded-full mt-[8px]"
  animate={{
    scale: [1, 1.5, 1],
    opacity: [1, 0.4, 1],
  }}
  transition={{
    duration: 1.5,
    repeat: Infinity,
  }}
/>
                      )}
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(n.id)}
                        onChange={(event) => {
                          event.stopPropagation();
                          toggleSelectItem(n.id);
                        }}
                        className="w-4 h-4 appearance-none border border-gray-400 rounded checked:bg-black checked:border-black relative cursor-pointer before:content-['✔'] before:absolute before:text-white before:text-[10px] before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:opacity-0 checked:before:opacity-100"
                      />
                    </div>

                    {/* ICON */}
                    <motion.div
  animate={
    n.unread
      ? {
          scale: [1, 1.08, 1],
        }
      : {}
  }
  transition={{
    duration: 2,
    repeat: Infinity,
  }}
                      className={`w-10 h-10 flex items-center justify-center rounded-full border ${n.type === "info"
                        ? "border-blue-200 bg-blue-50"
                        : n.type === "warning"
                          ? "border-yellow-200 bg-yellow-50"
                          : n.type === "success"
                            ? "border-green-200 bg-green-50"
                            : "border-red-200 bg-red-50"
                        }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${n.type === "info"
                          ? "text-blue-600"
                          : n.type === "warning"
                            ? "text-yellow-600"
                            : n.type === "success"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                      />
                    </motion.div>

                    {/* CONTENT */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-medium text-gray-900 dark:text-white">{n.title}</p>

                        {n.tags.map((tag, idx) => {
                          const TagIcon = tag.icon;

                          return (
                            <span
                              key={idx}
                              className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md ${tag.type === "info"
                                ? "bg-blue-100 text-blue-600"
                                : tag.type === "warning"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : tag.type === "success"
                                    ? "bg-green-100 text-green-700"
                                    : tag.type === "error"
                                      ? "bg-red-100 text-red-600"
                                      : tag.type === "workflow"
                                        ? "bg-blue-100 text-blue-600"
                                        : tag.type === "api"
                                          ? "bg-purple-100 text-purple-600"
                                          : tag.type === "user"
                                            ? "bg-green-100 text-green-700"
                                            : tag.type === "system"
                                              ? "bg-gray-200 text-gray-700"
                                              : "bg-gray-100 text-gray-600"
                                }`}
                            >
                              {TagIcon && <TagIcon className="w-3 h-3" />}
                              {tag.label}
                            </span>
                          );
                        })}
                      </div>

                    <p className="text-sm text-gray-500 dark:text-gray-400">{n.desc}</p>

                      <div className="flex items-center gap-4 text-[13px] text-gray-400 dark:text-gray-500 mt-1.5">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {n.time}
                        </span>

                        <span
                          onClick={(event) => {
                            event.stopPropagation();
                            handleNotificationClick(n);
                          }}
                          className="flex items-center gap-1.5 text-blue-600 font-medium cursor-pointer hover:underline"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                          {n.link}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CUSTOM SCROLLBAR */}
          <div className="absolute right-2 top-0 bottom-0 w-[17px] flex flex-col items-center">

              {/* FULL SCROLLBAR CONTAINER */}
              <div className="w-full h-full bg-[#6b7280] rounded-[30px] flex flex-col items-center py-0 ">

                {/* TOP ARROW */}
                <button
                  onClick={scrollUp}
                  className="text-white text-[10px] h-[16px] flex items-center justify-center"
                >
                  ▲
                </button>

                {/* TRACK AREA */}
                <div className="flex-1 w-full relative flex items-center justify-center px-[4px] py-[6px]">

                  <div
                    className="absolute w-[6px] bg-blue-500 rounded-[30px] transition-all duration-75"
                    style={{
                      height: `${thumbHeight}px`,
                      top: `${thumbTop + 6}px`,
                    }}
                  />
                </div>

                {/* BOTTOM ARROW */}
                <button
                  onClick={scrollDown}
                  className="text-white text-[10px] h-[16px] flex items-center justify-center"
                >
                  ▼
                </button>

              </div>
            </div>
          </div>

          <div className="flex justify-between items-center px-4 py-3 border-t dark:border-[#1E293B] text-sm">
            <p className="text-gray-400 dark:text-gray-500">
              Showing {filteredNotifications.length} of {notifications.length} notifications
            </p>

            <div className="flex gap-4 font-medium">
         <motion.button
  whileHover={{ scale: 1.05, y: -2 }}
  whileTap={{ scale: 0.95 }}
  onClick={markAllAsRead}
  className="text-blue-600 hover:text-blue-700 transition-colors"
>
  Mark all read
</motion.button>

<motion.button
  whileHover={{
    scale: 1.05,
    y: -2,
  }}
  whileTap={{
    scale: 0.95,
  }}
  onClick={clearReadNotifications}
  className={`transition-colors ${
    readCount === 0
      ? "text-gray-400 cursor-not-allowed"
      : "text-red-500 hover:text-red-600"
  }`}
  disabled={readCount === 0}
>
  Clear read ({readCount})
</motion.button>
            </div>
          </div>
          </div>
        </motion.div>
      
    </>

  );
}