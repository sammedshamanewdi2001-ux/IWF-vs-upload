import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Activity,
  Lock,
  ShellIcon, Shield, Clock,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const FALLBACK_PROFILE_IMAGE = "/src/assets/dashboard/comment2.jpg";

export default function AdminProfile() {

const [form, setForm] = useState({
  name: "",
  email: "",
  password: "",
  newPassword: "",
  confirmPassword: "",
});

const [profile, setProfile] = useState(null);
const [stats, setStats] = useState({
  managed_users: 0,
  tickets_resolved: 0,
  days_active: 0,
});
const [isLoading, setIsLoading] = useState(true);
const [isSaving, setIsSaving] = useState(false);
const [activities, setActivities] = useState([]);
const [isActivitiesLoading, setIsActivitiesLoading] = useState(false);
const [activitiesError, setActivitiesError] = useState("");

const [popup, setPopup] = useState(null);

const [activeTab, setActiveTab] = useState("profile");

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const validatePassword = (password) => {
  return /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/.test(password);
};

const getErrorMessage = async (response, fallback) => {
  try {
    const data = await response.json();
    return data.detail || data.message || fallback;
  } catch {
    return fallback;
  }
};

const profileImage = useMemo(() => {
  const imagePath = profile?.profile_picture || profile?.image;

  if (!imagePath) {
    return FALLBACK_PROFILE_IMAGE;
  }

  if (imagePath.startsWith("http")) {
    return imagePath;
  }

  return `${API_BASE_URL}/${imagePath}`;
}, [profile]);

const displayName = profile?.full_name || form.name || "Admin";
const displayEmail = profile?.email || form.email || "";
const displayRole = profile?.role === "super_admin" ? "Admin" : profile?.role || "Admin";
const isOnline = profile?.is_online ?? true;

const formatDateTime = (value) => {
  if (!value) return "Never";
  return new Date(value).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const formatActivityTime = (value) => {
  if (!value) return "Just now";

  const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hour${Math.floor(seconds / 3600) === 1 ? "" : "s"} ago`;
  return `${Math.floor(seconds / 86400)} day${Math.floor(seconds / 86400) === 1 ? "" : "s"} ago`;
};

const activityColor = (action = "") => {
  const normalized = action.toLowerCase();
  if (normalized.includes("ticket") || normalized.includes("resolved")) return "from-orange-500 to-yellow-500";
  if (normalized.includes("user")) return "from-blue-500 to-cyan-500";
  if (normalized.includes("integration")) return "from-green-500 to-emerald-500";
  if (normalized.includes("setting")) return "from-gray-500 to-gray-700";
  return "from-purple-500 to-pink-500";
};

useEffect(() => {
  let isMounted = true;

  const loadProfile = async () => {
    try {
      setIsLoading(true);

      const [profileResponse, statsResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/users/me`, {
          credentials: "include",
          headers: { Accept: "application/json" },
        }),
        fetch(`${API_BASE_URL}/users/me/profile-stats`, {
          credentials: "include",
          headers: { Accept: "application/json" },
        }),
      ]);

      if (!profileResponse.ok) {
        throw new Error(await getErrorMessage(profileResponse, "Failed to load admin profile"));
      }

      const profileData = await profileResponse.json();
      const statsData = statsResponse.ok ? await statsResponse.json() : stats;

      if (isMounted) {
        setProfile(profileData);
        setStats(statsData);
        setForm((current) => ({
          ...current,
          name: profileData.full_name || "",
          email: profileData.email || "",
        }));
        localStorage.setItem("adminUser", JSON.stringify(profileData));
      }
    } catch (error) {
      const storedUser = localStorage.getItem("adminUser");

      if (isMounted && storedUser) {
        const user = JSON.parse(storedUser);
        setProfile(user);
        setForm((current) => ({
          ...current,
          name: user.full_name || "",
          email: user.email || "",
        }));
      } else if (isMounted) {
        setPopup(error.message || "Login first to load admin profile");
      }
    } finally {
      if (isMounted) {
        setIsLoading(false);
      }
    }
  };

  loadProfile();

  return () => {
    isMounted = false;
  };
}, []);

useEffect(() => {
  if (activeTab !== "activity") return undefined;

  let isMounted = true;

  const loadActivities = async () => {
    try {
      setIsActivitiesLoading(true);
      setActivitiesError("");
      const response = await fetch(`${API_BASE_URL}/activities/recent`, {
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Failed to load recent activity"));
      }

      const payload = await response.json();
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.activities)
            ? payload.activities
            : Array.isArray(payload?.results)
              ? payload.results
              : [];

      if (isMounted) setActivities(list);
    } catch (error) {
      if (isMounted) setActivitiesError(error.message || "Failed to load recent activity");
    } finally {
      if (isMounted) setIsActivitiesLoading(false);
    }
  };

  loadActivities();
  const intervalId = window.setInterval(loadActivities, 15000);

  return () => {
    isMounted = false;
    window.clearInterval(intervalId);
  };
}, [activeTab]);

const saveProfile = async () => {
  if (!form.name || !form.email) {
    setPopup("All fields are required");
    return;
  }

  if (!validateEmail(form.email)) {
    setPopup("Enter valid email (example@domain.com)");
    return;
  }

  try {
    setIsSaving(true);

    const params = new URLSearchParams({
      full_name: form.name,
      email: form.email,
    });

    const response = await fetch(`${API_BASE_URL}/users/profile?${params.toString()}`, {
      method: "PUT",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(await getErrorMessage(response, "Profile update failed"));
    }

    const data = await response.json();
    // The API may return either the user object directly or inside `user`.
    // Keep the submitted values as a fallback so the header updates immediately.
    const updatedUser = {
      ...profile,
      full_name: form.name,
      email: form.email,
      ...(data.user || data),
    };

    setProfile(updatedUser);
    setForm((current) => ({
      ...current,
      name: updatedUser.full_name || form.name,
      email: updatedUser.email || form.email,
    }));
    localStorage.setItem("adminUser", JSON.stringify(updatedUser));
    window.dispatchEvent(new Event("adminProfileUpdated"));
    setPopup("Profile updated successfully");
  } catch (error) {
    setPopup(error.message || "Profile update failed");
  } finally {
    setIsSaving(false);
  }
};

const updatePassword = async () => {
  if (!form.password || !form.newPassword || !form.confirmPassword) {
    setPopup("Please fill all fields");
    return;
  }

  if (!validatePassword(form.newPassword)) {
    setPopup("Password must be 8+ chars, include number & special character");
    return;
  }

  if (form.newPassword !== form.confirmPassword) {
    setPopup("Passwords do not match");
    return;
  }

  try {
    setIsSaving(true);
    const response = await fetch(`${API_BASE_URL}/users/change-password`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        current_password: form.password,
        new_password: form.newPassword,
      }),
    });

    if (!response.ok) {
      throw new Error(await getErrorMessage(response, "Password update failed"));
    }

    setForm((current) => ({
      ...current,
      password: "",
      newPassword: "",
      confirmPassword: "",
    }));
    setPopup("Password updated successfully");
  } catch (error) {
    setPopup(error.message || "Password update failed");
  } finally {
    setIsSaving(false);
  }
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const hoverCard = {
  whileHover: {
    y: -6,
    scale: 1.02,
    transition: { duration: 0.25 },
  },
};

const popupAnimation = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
  },
};

const tabClass = (tab) =>
  `flex items-center gap-2 px-5 h-[42px] rounded-xl transition-all duration-300
  ${
    activeTab === tab
      ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_0_25px_rgba(59,130,246,0.6)]"
      : "bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-[1.03]"
  }`;
  return (
    <div className="w-screen -ml-[350px] pl-[350px] pr-0 2xl:pr-00 space-y-6">

      {/* ================= HEADER ================= */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
      <div className="flex items-center gap-3">
  <User size={28} className="text-blue-500" />

  <h2 className="font-bold text-[36px] leading-[40px] tracking-[0px] text-gray-900 dark:text-white">
    Admin Profile
  </h2>
</div>

        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Manage your administrator account, security settings and activity
        </p>
      </motion.div>

      {/* ================= PROFILE CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-[#111827] rounded-2xl p-6 flex flex-col lg:flex-row justify-between gap-6
border border-gray-200 dark:border-white/10
shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
      >
        {/* LEFT */}
        <div className="flex gap-4 items-center">

          <motion.div
  className="relative"
  animate={{
    y: [0, -4, 0],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
  }}
>
            <img
              src={profileImage}
              className="w-[96px] h-[96px] rounded-xl object-cover"
              alt="Admin profile"
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-[3px] border-white dark:border-[#111827] rounded-full shadow-[0_0_0_4px_rgba(34,197,94,0.18)]"></span>
        </motion.div>

          <div>
            <h2 className="text-2xl font-semibold dark:text-white">
              {displayName}
            </h2>

            <p className="text-blue-500 text-sm">
              {displayEmail}
            </p>

            <div className="flex gap-2 mt-3">
              <span className="
  px-3 py-1 text-sm rounded-full
  bg-blue-500 text-white
  shadow-[0_6px_18px_rgba(59,130,246,0.45)]
">
                {displayRole}
              </span>

              <span className="px-3 py-1 text-[0px] rounded-full bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.16)]"></span>
                <span className="text-sm">Online</span>
                ● Online
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT STATS */}
        <div className="flex gap-4 flex-wrap">

          {[
            { value: stats.managed_users ?? 0, label: "Managed Users" },
            { value: stats.tickets_resolved ?? 0, label: "Tickets Resolved" },
            { value: stats.days_active ?? 0, label: "Days Active" },
          ].map((item, i) => (
            <motion.div
  key={i}
  variants={cardVariants}
  whileHover={{
    y: -8,
    scale: 1.05,
  }}
              className="bg-gray-50 dark:bg-[#1F2937] 
border border-gray-200 dark:border-white/10 
rounded-2xl px-6 py-4 text-center min-w-[120px]"
            >
              <p className="text-xl font-semibold dark:text-white">
                {item.value}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>
      </motion.div>

      {/* ================= TABS ================= */}


        <div className="flex gap-3 flex-wrap">

  {/* PROFILE */}
  <motion.button
  whileHover={{
    y: -3,
    scale: 1.04,
  }}
  whileTap={{
    scale: 0.95,
  }} onClick={() => setActiveTab("profile")} className={tabClass("profile")}>
  <User size={16} />
  Profile Overview
</motion.button>

  {/* SECURITY */}
  <motion.button
  whileHover={{
    y: -3,
    scale: 1.04,
  }}
  whileTap={{
    scale: 0.95,
  }} onClick={() => setActiveTab("security")} className={tabClass("security")}>
  <Lock size={16} />
  Security
</motion.button>

  {/* ACTIVITY */}
  <motion.button
  whileHover={{
    y: -3,
    scale: 1.04,
  }}
  whileTap={{
    scale: 0.95,
  }}onClick={() => setActiveTab("activity")} className={tabClass("activity")}>
  <Activity size={16} />
  Recent Activity
</motion.button>
</div>


      
      {/* ================= CONTENT ================= */}

{/* PROFILE TAB */}
{activeTab === "profile" && (
  <div className="grid w-full grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT - PERSONAL INFO */}
       <motion.div
  variants={cardVariants}
  initial="hidden"
  animate="show"
  {...hoverCard}
          className="lg:col-span-2 bg-white dark:bg-[#111827] rounded-2xl p-6
border border-gray-200 dark:border-white/10
shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-2 text-black-500">
            <User size={18}  className="text-purple-500"/>
            <h3 className="font-semibold text-lg dark:text-white">
              Personal Information
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <input
  value={form.name}
  onChange={(e) => setForm({ ...form, name: e.target.value })}
  className="w-full mt-1 p-3 rounded-xl border bg-gray-50 dark:bg-[#1F2937]"
/>
            </div>

            <div>
              <label className="text-sm text-gray-500">Email Address</label>
              <input
  value={form.email}
  onChange={(e) => setForm({ ...form, email: e.target.value })}
  className="w-full mt-1 p-3 rounded-xl border bg-gray-50 dark:bg-[#1F2937]"
/>
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-500">Role</label>
              <input
                value={displayRole}
                readOnly
                className="w-full mt-1 p-3 rounded-xl border bg-gray-50 dark:bg-[#1F2937]"
              />
            </div>

          </div>

          <div className="flex justify-end mt-6">
            <button
  onClick={() => {
    if (!form.name || !form.email) {
      setPopup("All fields are required");
      return;
    }

    if (!validateEmail(form.email)) {
      setPopup("Enter valid email (example@domain.com)");
      return;
    }

    setPopup("Profile updated successfully ✅");
  }}
  onClick={saveProfile}
  disabled={isSaving || isLoading}
  className="
  px-6 py-3 rounded-xl
  bg-blue-500 text-white
  shadow-[0_10px_25px_rgba(59,130,246,0.45)]
  hover:shadow-[0_12px_30px_rgba(59,130,246,0.55)]
  hover:-translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-60
  transition-all duration-300
"
>
  {isSaving ? "Saving..." : "Save Changes"}
</button>
          </div>
        </motion.div>


        {/* RIGHT - SECURITY */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#111827] 
border border-gray-200 dark:border-white/10 
rounded-2xl p-6 space-y-4 
h-fit self-start"
        >
          <div className="flex items-center gap-2 text-purple-500">
            <Lock size={18} />
            <h3 className="font-semibold dark:text-white">
              Security Status
            </h3>
          </div>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span className="text-gray-500">Two-Factor Auth</span>
              <span className="text-green-500 font-medium">Enabled</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Last Login</span>
              <span className="text-green-500">{profile?.last_login || "Today, 9:41 AM"}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Session Timeout</span>
              <span className="text-green-500">{profile?.session_timeout || "8 hours"}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">IP Whitelist</span>
              <span className="text-orange-500">{profile?.ip_whitelist || "Not configured"}</span>
            </div>

          </div>
        </motion.div>
         </div>
)}

{/*======== security ========= */}
{activeTab === "security" && (
  <div className="grid w-full grid-cols-1 lg:grid-cols-3 gap-6">

    {/* ================= LEFT SECTION ================= */}
    <div className="lg:col-span-2 flex flex-col gap-6 2xl:gap-8">

      {/* CHANGE PASSWORD */}
      <motion.div
  variants={cardVariants}
  initial="hidden"
  animate="show"
  {...hoverCard}
        className="bg-white dark:bg-[#111827] border rounded-2xl p-6 space-y-6 shadow-sm"
      >
        <div className="flex items-center gap-3">
  <Lock size={20} className="text-purple-500" />

  <h3 className="font-semibold text-[18px] text-gray-900 dark:text-white">
    Change Password
  </h3>
        </div>

        {/* Current Password */}
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-400 text-sm font-medium">Current Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="Enter current password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full mt-1 p-3 pr-10 rounded-xl border border-gray-200 dark:border-white/10 
bg-gray-50 dark:bg-[#1F2937] 
text-gray-800 dark:text-white 
placeholder:text-gray-400
focus:ring-2 focus:ring-blue-500/30 outline-none dark:bg-[#1F2937]"
            />
          </div>
        </div>

        {/* New Password */}
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-400 text-sm font-medium">New Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="Enter new password"
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              className="w-full mt-1 p-3 pr-10 rounded-xl border border-gray-200 dark:border-white/10 
bg-gray-50 dark:bg-[#1F2937] 
text-gray-800 dark:text-white 
placeholder:text-gray-400
focus:ring-2 focus:ring-blue-500/30 outline-none dark:bg-[#1F2937]"
            />
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-400 text-sm font-medium">Confirm New Password</label>
          <input
            type="password"
            placeholder="Confirm new password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            className="w-full mt-1 p-3 rounded-xl border border-gray-200 dark:border-white/10 
bg-gray-50 dark:bg-[#1F2937] 
text-gray-800 dark:text-white 
placeholder:text-gray-400
focus:ring-2 focus:ring-blue-500/30 outline-none dark:bg-[#1F2937]"
          />
        </div>

        {/* BUTTON */}
        <div className="flex justify-end">
          <button
            onClick={() => {
              if (!form.password || !form.newPassword || !form.confirmPassword) {
                setPopup("Please fill all fields");
                return;
              }

              if (!validatePassword(form.newPassword)) {
                setPopup("Password must be 8+ chars, include number & special character");
                return;
              }

              if (form.newPassword !== form.confirmPassword) {
                setPopup("Passwords do not match ❌");
                return;
              }

              setPopup("Password updated successfully 🔐");
            }}
            onClick={updatePassword}
            disabled={isSaving}
            className="
  px-6 py-3 rounded-xl
  bg-blue-500 text-white
  shadow-[0_10px_25px_rgba(59,130,246,0.45)]
  hover:shadow-[0_12px_30px_rgba(59,130,246,0.55)]
  hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60
  transition-all duration-300
"
          >
            {isSaving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </motion.div>

      {/* ================= 2FA SECTION ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-[#111827] border rounded-2xl p-6 space-y-4 shadow-sm"
      >
        <div className="flex items-center gap-2 text-purple-500">
          <Shield size={20} />
          <h3 className="font-semibold text-lg text-black  dark:text-white">
            Two-Factor Authentication
          </h3>
        </div>

        <div className="flex justify-between items-center bg-green-50 dark:bg-green-900/20 border border-green-200 rounded-xl p-4">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-600">
              ✔
            </div>

            <div>
              <p className="font-medium text-green-700 dark:text-green-400">
                2FA is Enabled
              </p>
              <p className="text-sm text-gray-500">
                Your account is protected with two-factor authentication
              </p>
            </div>
          </div>

          <button className="px-4 py-2 rounded-lg border border-red-300 text-red-500 hover:bg-red-50">
            Disable
          </button>
        </div>
      </motion.div>

    </div>

    {/* ================= RIGHT SECTION ================= */}
   <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="lg:col-span-1 bg-white dark:bg-[#111827] border rounded-2xl p-6 2xl:p-8 space-y-4 shadow-sm border-gray-200 dark:border-white/10 

h-fit self-start"
>
      <h3 className="font-semibold text-lg dark:text-white">
        Active Sessions
      </h3>

      {[
        {
          device: "Chrome — macOS",
          ip: "192.168.1.1",
          status: "Current",
          time: "Current session",
          color: "green",
        },
        {
          device: "Safari — iPhone",
          ip: "192.168.1.2",
          status: "Revoke",
          time: "2 hours ago",
          color: "red",
        },
        {
          device: "Firefox — Windows",
          ip: "10.0.0.5",
          status: "Revoke",
          time: "1 day ago",
          color: "red",
        },
      ].map((item, i) => (
        <motion.div
  key={i}
  whileHover={{
    x: 8,
    scale: 1.02,
  }}
  className="flex items-start justify-between p-4 rounded-xl 
  bg-gray-50 dark:bg-[#1F2937] 
  border border-gray-200 dark:border-white/10"
>
  {/* LEFT CONTENT */}
  <div>
    <p className="font-semibold text-gray-900 dark:text-white">
      {item.device}
    </p>
    <p className="text-sm text-gray-500">{item.ip}</p>
    <p className="text-xs text-gray-400">{item.time}</p>
  </div>

  {/* RIGHT STATUS */}
  <span
    className={`text-sm font-medium whitespace-nowrap ${
      item.color === "green"
        ? "text-green-600"
        : "text-red-500 cursor-pointer hover:underline"
    }`}
  >
    {item.status}
  </span>
</motion.div>
      ))}
    </motion.div>
  </div>
)}
{activeTab === "activity" && (
  <div className="w-full">

    <motion.div className="w-full min-w-0 bg-white dark:bg-[#111827] border rounded-2xl p-6 2xl:p-8 3xl:p-10 space-y-6 shadow-sm">

      {/* HEADER */}
      <div className="flex items-center gap-3 text-purple-500">
        <Clock size={22} />
        <h3 className="font-semibold text-lg 2xl:text-xl 3xl:text-2xl text-black dark:text-white">
          Recent Admin Activity
        </h3>
      </div>

      {/* ACTIVITY LIST */}
      <div className="space-y-4 2xl:space-y-6">

        {isActivitiesLoading && activities.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">Loading recent activity...</p>
        )}

        {activitiesError && (
          <p className="py-8 text-center text-sm text-red-500">{activitiesError}</p>
        )}

        {!isActivitiesLoading && !activitiesError && activities.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">No recent admin activity found.</p>
        )}

        {activities.map((item, i) => (
          <motion.div
  key={item.id || `${item.action_type}-${item.created_at}-${i}`}
  initial={{
    opacity: 0,
    x: -40,
  }}
  animate={{
    opacity: 1,
    x: 0,
  }}
  transition={{
    delay: i * 0.12,
  }}
  whileHover={{
    x: 10,
    scale: 1.02,
  }}
            className="flex items-start gap-4 p-4 2xl:p-5 rounded-xl bg-gray-50 dark:bg-[#1F2937] hover:shadow-md transition w-full"
          >
            {/* ICON */}
            <div
              className={`min-w-[44px] h-[44px] flex items-center justify-center rounded-xl text-white bg-gradient-to-r ${activityColor(item.action_type)}`}
            >
              <Activity size={18} />
            </div>

            {/* CONTENT */}
            <div className="flex-1">

              <p className="font-semibold text-base 2xl:text-lg dark:text-white">
                {(item.action_type || "Activity").replace(/_/g, " ")}
              </p>

              <p className="text-sm 2xl:text-base text-gray-500 mt-1">
                {item.description || (item.ticket_id ? `Ticket #${item.ticket_id}` : "No description")}
              </p>

              <div className="flex items-center gap-1 text-xs 2xl:text-sm text-gray-400 mt-2">
                <Clock size={10}/> {formatActivityTime(item.created_at)}
              </div>

            </div>
          </motion.div>
        ))}

      </div>

    </motion.div>
  </div>
)}
{popup && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white dark:bg-[#111827] p-6 rounded-xl shadow-xl w-[320px] text-center">
      <p className="text-lg font-semibold dark:text-white">{popup}</p>
      <motion.button
  whileHover={{
    scale: 1.04,
    y: -2,
  }}
  whileTap={{
    scale: 0.95,
  }}
        onClick={() => setPopup(null)}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        OK
      </motion.button>
    </div>
  </div>
)}
      </div>

      

  );
}
