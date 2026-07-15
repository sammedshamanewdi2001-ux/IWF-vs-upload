import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Edit,
  Trash2,
  Mail,
  UserCheck,
  Shield,
  Users,
  Activity,
  Plus,
  Search,
  MoreVertical,
  Download,
  Image,
  Loader2
} from "lucide-react";
import api from "../../utils/axiosConfig";
import toast from "../../utils/toast";

const getDisplayDate = (value) => {
  if (!value) return "Never";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Never" : date.toLocaleDateString();
};

const mapApiUser = (user) => ({
  id: user.id,
  name: user.full_name || "Unnamed user",
  emails: user.email ? [user.email] : [],
  role: user.role || "Viewer",
  dept: user.department || "Unassigned",
  project: user.project || "General",
  level: user.level || "Junior",
  status: user.is_active === false ? "inactive" : "active",
  date: getDisplayDate(user.last_login_at),
  image: user.profile_picture || user.image || "",
});

export default function Usermanagement() {
  const [tempEmails, setTempEmails] = useState([]);
  const [currentEmail, setCurrentEmail] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [usersData, setUsersData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState('bottom');
  const [imagePreview, setImagePreview] = useState(null);

  const [showSendModal, setShowSendModal] = useState(false);
  const [selectedUserEmails, setSelectedUserEmails] = useState([]);
  const [sendMessage, setSendMessage] = useState('');

  const [formData, setFormData] = useState({
    name: "",
    dept: "Engineering",
    role: "Developer",
    project: "General",
    level: "Junior",
    image: ""
  });

  const rowRefs = useRef({});
  const containerRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const loadUsers = async () => {
      try {
        const response = await api.get("/users");
        if (mounted) {
          setUsersData((response.data?.users || []).map(mapApiUser));
        }
      } catch (error) {
        if (mounted) {
          toast.error("Unable to load users", error.response?.data?.detail || "Please check your connection and try again.");
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    loadUsers();
    return () => { mounted = false; };
  }, []);

  const filteredUsers = usersData
    .filter((u) => u.role !== "Admin")
    .filter((u) => {
      const search = searchTerm.toLowerCase();
      return (
        u.name.toLowerCase().includes(search) ||
        u.dept.toLowerCase().includes(search) ||
        u.emails.some((email) =>
          email.toLowerCase().includes(search)
        )
      );
    })
    .filter((u) => {
      return roleFilter ? u.role === roleFilter : true;
    })
    .filter((u) => {
      return statusFilter ? u.status === statusFilter : true;
    });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(usersData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "users-data.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Enter the user's full name");
      return false;
    }
    
    const emails = [...tempEmails, currentEmail.trim()].filter(Boolean);
    if (emails.length !== 1) {
      toast.error("Enter one email address", "Each user account must have one unique email address.");
      return false;
    }

    if (!/^\S+@\S+\.\S+$/.test(emails[0])) {
      toast.error("Enter a valid email address");
      return false;
    }

    return true;
  };

  const removeEmailField = (index) => {
    const newEmails = [...tempEmails];
    newEmails.splice(index, 1);
    setTempEmails(newEmails);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      dept: "Engineering",
      role: "Developer",
      project: "General",
      level: "Junior",
      image: ""
    });
    setTempEmails([]);
    setCurrentEmail("");
    setImagePreview(null);
    setIsEdit(false);
    setSelectedUserId(null);
  };

  const handleAddUser = async () => {
    if (!validateForm()) return;

    const email = [...tempEmails, currentEmail.trim()].find(Boolean);
    setIsSaving(true);
    try {
      const response = await api.post("/users/create", {
        full_name: formData.name.trim(),
        email,
        department: formData.dept,
        project: formData.project.trim() || "General",
        role: formData.role,
        level: formData.level,
      });
      const createdUser = mapApiUser(response.data.user);
      setUsersData((users) => [...users, createdUser]);
      setShowModal(false);
      resetForm();
      toast.success("User added", `An invitation was sent to ${email}.`);
    } catch (error) {
      toast.error("Could not add user", error.response?.data?.detail || "Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditClick = (user) => {
    setFormData({
      name: user.name,
      dept: user.dept,
      role: user.role,
      project: user.project || "General",
      level: user.level || "Junior",
      image: user.image || ""
    });
    setTempEmails(user.emails || []);
    setCurrentEmail("");
    setImagePreview(user.image || null);
    setSelectedUserId(user.id);
    setIsEdit(true);
    setShowModal(true);
    setOpenMenu(null);
  };

  const handleUpdateUser = () => {
    if (!validateForm()) return;
    
    const allEmails = [...tempEmails];
    if (currentEmail.trim() !== "") {
      allEmails.push(currentEmail.trim());
    }
    
    const updatedUsers = usersData.map((user) => user.id === selectedUserId ? {
      ...user,
      name: formData.name.trim(),
      emails: allEmails,
      dept: formData.dept,
      role: formData.role,
      project: formData.project,
      level: formData.level,
      image: imagePreview || user.image
    } : user);
    
    setUsersData(updatedUsers);
    setShowModal(false);
    resetForm();
  };

  // FIXED: Delete user by finding the actual user in the original array
  const handleDeleteUser = async (userToDelete) => {
    if (!window.confirm(`Remove ${userToDelete.name}? This cannot be undone.`)) return;
    try {
      await api.delete(`/users/${userToDelete.id}`);
      setUsersData((users) => users.filter((user) => user.id !== userToDelete.id));
      toast.success("User removed");
    } catch (error) {
      toast.error("Could not remove user", error.response?.data?.detail || "Please try again.");
    } finally {
      setOpenMenu(null);
    }
  };

  const handleSendEmail = (user) => {
    setSelectedUserEmails(user.emails);
    setShowSendModal(true);
    setOpenMenu(null);
  };

  const handleSendSubmit = () => {
    if (sendMessage.trim() === '') {
      alert('Please enter a message');
      return;
    }
    console.log('Sending email to', selectedUserEmails.join(', '), ':', sendMessage);
    alert(`Email sent successfully to ${selectedUserEmails.join(', ')}`);
    setShowSendModal(false);
    setSendMessage('');
  };

  const getRoleStyle = (role) => {
    switch (role) {
      case "Developer":
        return "bg-gradient-to-r from-blue-500 to-cyan-500 text-white";
      case "Business User":
        return "bg-gradient-to-r from-purple-500 to-pink-500 text-white";
      case "Viewer":
        return "bg-gray-500 text-white";
      default:
        return "bg-blue-100 text-blue-600";
    }
  };

  const getStatusStyle = (status) => {
    return status === "active"
      ? "bg-green-100 text-green-600"
      : "bg-gray-200 text-gray-600";
  };

  // Calculate dropdown position based on available space
  const calculateDropdownPosition = (index) => {
    const row = rowRefs.current[index];
    const container = containerRef.current;
    
    if (!row || !container) return;

    const rowRect = row.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    const spaceAbove = rowRect.top - containerRect.top;
    const spaceBelow = containerRect.bottom - rowRect.bottom;
    
    const dropdownHeight = 320;
    
    if (spaceBelow >= dropdownHeight) {
      setDropdownPosition('bottom');
    } else if (spaceAbove >= dropdownHeight) {
      setDropdownPosition('top');
    } else {
      setDropdownPosition(spaceAbove > spaceBelow ? 'top' : 'bottom');
    }
  };

  const handleMenuToggle = (index, e) => {
    e.stopPropagation();
    
    if (openMenu === index) {
      setOpenMenu(null);
      return;
    }
    
    calculateDropdownPosition(index);
    setOpenMenu(index);
  };

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openMenu !== null) {
        const dropdown = document.querySelector('.dropdown-menu');
        const moreIcon = event.target.closest('.more-icon');
        
        if (dropdown && !dropdown.contains(event.target) && !moreIcon) {
          setOpenMenu(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenu]);

  // Recalculate position on scroll/resize
  useEffect(() => {
    if (openMenu !== null) {
      const handleUpdate = () => {
        calculateDropdownPosition(openMenu);
      };

      window.addEventListener('scroll', handleUpdate);
      window.addEventListener('resize', handleUpdate);
      
      return () => {
        window.removeEventListener('scroll', handleUpdate);
        window.removeEventListener('resize', handleUpdate);
      };
    }
  }, [openMenu]);

  return (
    <motion.div
      className="space-y-4 dark:bg-[#0F172A] dark:text-white min-h-screen transition-colors duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users className="text-blue-600" size={34} />
            <h1 className="text-4xl font-bold">
              User & Access Management
            </h1>
          </div>
          <p className="text-gray-500 text-[18px]">
            Manage users, roles, and secure system access
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-4 px-6 py-2 rounded-xl border border-blue-600 text-blue-500 dark:bg-[#111827]"
          >
            <Download size={18} />
            Export
          </button>

          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-400 to-indigo-500 text-white px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <Plus size={18} />
            Add User
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={filteredUsers.length}
          icon={<Users />}
          color="bg-gradient-to-r from-blue-500 to-cyan-500"
          className="h-40"
        />

        <StatCard
          title="Active Users"
          value={filteredUsers.filter((u) => u.status === "active").length}
          icon={<Activity />}
          color="bg-gradient-to-r from-green-500 to-emerald-500"
          className="h-40"
        />

        <StatCard
          title="Viewer"
          value={filteredUsers.filter((u) => u.role === "Viewer").length}
          icon={<Shield />}
          color="bg-gradient-to-r from-red-500 to-pink-500"
          className="h-40"
        />

        <StatCard
          title="Team Members"
          value={filteredUsers.filter((u) => u.role === "Developer").length}
          icon={<Users />}
          color="bg-gradient-to-r from-purple-500 to-pink-500"
          className="h-40"
        />
      </div>

      <div className="bg-white dark:bg-[#111827] p-4 rounded-xl shadow flex items-center justify-between gap-4 border dark:border-gray-700">
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-2 rounded-lg">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search users by name, email, or department..."
            className="bg-transparent outline-none text-sm w-full text-black dark:text-white placeholder-gray-500"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-5">
          <select
            className="px-4 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-[#1F2937] text-sm text-black dark:text-white"
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">All Roles</option>
            <option>Developer</option>
            <option>Business User</option>
            <option>Viewer</option>
          </select>

          <select
            className="px-4 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-[#1F2937] text-sm text-black dark:text-white"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* User Table */}
      <div 
        ref={containerRef} 
        className="bg-white dark:bg-[#111827] rounded-xl shadow border dark:border-gray-700 relative overflow-visible"
      >
        {/* Header */}
        <div className="grid grid-cols-[7.9fr_4.0fr_5.0fr_5.0fr_3.5fr_2.5fr] px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
          <p>User</p>
          <p>Role</p>
          <p>Department</p>
          <p>Status</p>
          <p>LastLogin</p>
          <p className="text-right mr-5">Actions</p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-gray-500 dark:text-gray-400">
            <Loader2 size={18} className="animate-spin" /> Loading users...
          </div>
        )}
        {!isLoading && filteredUsers.length === 0 && (
          <p className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">No users found.</p>
        )}
        
        {filteredUsers.map((user, i) => (
          <motion.div
            key={i}
            ref={el => rowRefs.current[i] = el}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{
              scale: 1.005,
            }}
            className={`
              grid grid-cols-[5.8fr_5.5fr_4.0fr_5fr_3fr_2.5fr]
              items-center
              px-6 py-4
              border-b dark:border-gray-700
              gap-4
              hover:bg-gray-50
              dark:hover:bg-[#1F2937]
              transition-colors
              relative
              ${openMenu === i ? 'z-10' : 'z-0'}
            `}
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={user.image || `https://i.pravatar.cc/40?img=${i + 1}`}
                className="w-10 h-10 rounded-full"
                alt={user.name}
              />
              <div className="min-w-0">
                <p className="font-medium truncate text-black dark:text-white">{user.name}</p>
                <div className="flex flex-wrap gap-1 text-xs text-gray-600 dark:text-gray-400">
                  <span className="truncate max-w-[160px]">
                    {user.emails[0]}
                  </span>
                  {user.emails.length > 1 && (
                    <span>+{user.emails.length - 1}</span>
                  )}
                </div>
              </div>
            </div>
            
            <span className={`px-19 pl-2 py-2 rounded-full w-20 ml-10 text-[10px] ${getRoleStyle(user.role)}`}>
              {user.role}
            </span>

            <p className="text-[#364153] dark:text-gray-300">{user.dept}</p>
            <span className={`px-5 py-1 rounded-full w-20 text-xs ${getStatusStyle(user.status)}`}>
              {user.status}
            </span>

            <p className="text-[#364153] dark:text-gray-300">{user.date}</p>

            <div className="flex justify-end relative">
              <MoreVertical
                size={18}
                className="cursor-pointer ml-auto text-gray-500 hover:text-gray-700 mr-8 more-icon"
                onClick={(e) => handleMenuToggle(i, e)}
              />

              <AnimatePresence>
                {openMenu === i && (
                  <motion.div
                    initial={{ 
                      opacity: 0, 
                      scale: 0.95,
                      y: dropdownPosition === 'top' ? 10 : -10
                    }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      y: 0
                    }}
                    exit={{ 
                      opacity: 0, 
                      scale: 0.95,
                      y: dropdownPosition === 'top' ? 10 : -10
                    }}
                    transition={{ duration: 0.15 }}
                    className="
                      dropdown-menu
                      absolute
                      right-4
                      w-44
                      bg-white
                      dark:bg-[#1F2937]
                      border
                      dark:border-gray-700
                      rounded-lg
                      shadow-2xl
                      overflow-hidden
                      z-[99999]
                    "
                    style={{
                      position: 'absolute',
                      ...(dropdownPosition === 'top' 
                        ? { bottom: '100%', marginBottom: '8px', transformOrigin: 'bottom' }
                        : { top: '100%', marginTop: '8px', transformOrigin: 'top' }
                      ),
                      boxShadow: '0 10px 40px rgba(0,0,0,0.25)',
                      pointerEvents: 'auto'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => {
                        handleEditClick(user, i);
                        setOpenMenu(null);
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#374151] w-full text-xs transition-colors"
                    >
                      <Edit size={14} /> Edit user
                    </button>

                    <button
                      onClick={() => {
                        handleSendEmail(user);
                        setOpenMenu(null);
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#374151] dark:text-white w-full text-xs transition-colors"
                    >
                      <Mail size={14} /> Send email
                    </button>

                    <button 
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#374151] dark:text-white w-full text-xs transition-colors"
                    >
                      <UserCheck size={14} /> Change role
                    </button>

                    <button 
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-100 dark:hover:bg-[#374151] dark:text-white w-full text-xs transition-colors"
                    >
                      <Shield size={14} /> Permissions
                    </button>

                    <div className="border-t dark:border-gray-700"></div>

                    <button
                      onClick={() => {
                        handleDeleteUser(user);
                        setOpenMenu(null);
                      }}
                      className="
                        flex items-center gap-2.5
                        w-full
                        px-3 py-2
                        text-red-500
                        whitespace-nowrap
                        hover:bg-red-50
                        dark:hover:bg-red-900/20
                        transition-colors
                        text-xs
                      "
                    >
                      <Trash2 size={14} />
                      Remove user
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white dark:bg-[#111827] dark:text-white p-8 rounded-2xl w-[600px] shadow-xl relative border dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white text-xl"
              onClick={() => {
                setShowModal(false);
                resetForm();
              }}
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-1 text-black dark:text-white">
              {isEdit ? "Edit User" : "Add User"}
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mb-3">
              {isEdit ? "Update user information, role, and permissions." : "Add a new user to the system."}
            </p>

            <div className="space-y-6">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Profile Image
                </label>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={imagePreview || "https://via.placeholder.com/80"}
                      className="w-20 h-20 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
                      alt="Profile"
                    />
                    <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full cursor-pointer hover:bg-blue-600 transition">
                      <Image size={16} />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Click the camera icon to upload
                  </p>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Name *
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="w-full bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Email *
                </label>
                <div className="bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 px-3 py-2 rounded-xl flex flex-wrap gap-2">
                  {tempEmails.map((email, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs flex items-center gap-1"
                    >
                      {email}
                      <button
                        onClick={() => removeEmailField(index)}
                        className="text-blue-500 hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <input
                    type="email"
                    placeholder="Enter email and press Enter"
                    value={currentEmail}
                    onChange={(e) => setCurrentEmail(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm px-1 text-black dark:text-white placeholder-gray-400"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && currentEmail.trim() !== "") {
                        e.preventDefault();
                        setTempEmails([...tempEmails, currentEmail.trim()]);
                        setCurrentEmail("");
                      }
                    }}
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Add one unique email address for this user.
                </p>
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Department
                </label>
                <select
                  name="dept"
                  value={formData.dept}
                  onChange={handleChange}
                  className="w-full bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Support</option>
                  <option>Design</option>
                </select>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Role
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Developer</option>
                  <option>Business User</option>
                  <option>Viewer</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Project</label>
                  <input
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    placeholder="e.g. Platform"
                    className="w-full bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Level</label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="w-full bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Junior</option>
                    <option>Mid</option>
                    <option>Senior</option>
                    <option>Lead</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-6 pt-4 border-t dark:border-gray-700">
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="px-5 py-2 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#374151]"
              >
                Cancel
              </button>
              <button
                onClick={isEdit ? handleUpdateUser : handleAddUser}
                disabled={isSaving}
                className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md hover:shadow-lg hover:from-blue-600 hover:to-indigo-700 transition-all disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? "Adding user..." : isEdit ? "Save Changes" : "Add User"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showSendModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white dark:bg-[#111827] dark:text-white p-6 rounded-xl border dark:border-gray-700 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={() => setShowSendModal(false)}
            >
              ✕
            </button>

            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Mail className="text-blue-600" size={20} />
              Send Email
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  To:
                </label>
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-black dark:text-white px-4 py-2 rounded-lg flex-wrap">
                  {selectedUserEmails.map((email, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {email}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Message:
                </label>
                <textarea
                  value={sendMessage}
                  onChange={(e) => setSendMessage(e.target.value)}
                  placeholder="Enter your message..."
                  className="
                    w-full
                    bg-white dark:bg-[#1F2937]
                    text-black dark:text-white
                    border border-gray-300 dark:border-gray-700
                    rounded-lg px-3 py-2
                    placeholder-gray-400 dark:placeholder-gray-200
                    focus:ring-2 focus:ring-blue-500
                    focus:border-blue-500
                    resize-y min-h-[120px]
                    outline-none
                  "
                  rows={5}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button
                onClick={() => {
                  setShowSendModal(false);
                  setSendMessage('');
                }}
                className="
                  px-6 py-2
                  border border-gray-300 dark:border-gray-600
                  rounded-lg
                  text-gray-700 dark:text-gray-300
                  hover:bg-gray-50 dark:hover:bg-[#1F2937]
                  transition-colors
                "
              >
                Cancel
              </button>
              <button
                onClick={handleSendSubmit}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-md hover:shadow-lg hover:from-blue-600 hover:to-indigo-700 transition-all"
              >
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-gradient-to-br from-gray-50 to-gray-200 dark:from-[#1E293B] dark:to-[#0F172A] p-[2px] rounded-2xl shadow-md"
    >
      <div className="bg-white dark:bg-[#111827] rounded-2xl p-4 px-5 flex justify-between min-h-[100px] items-center">
        <div>
          <p className="text-[#4A5565] dark:text-gray-300 text-lg">{title}</p>
          <h2 className="text-3xl font-bold text-black dark:text-white">{value}</h2>
        </div>
        <motion.div
          whileHover={{ rotate: 8 }}
          className={`${color} text-white p-3 rounded-xl shadow-md`}
        >
          {icon}
        </motion.div>
      </div>
    </motion.div>
  );
}
