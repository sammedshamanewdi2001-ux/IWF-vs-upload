import { useState, useEffect } from "react";

import {
  Users,
  Search,
  UserCog,
  Crown,
  Trash2,
  ChevronRight,
  UserPlus, Shield, Settings, Sparkles, Rocket, Check,UserCheck
} from "lucide-react";



import sarah from "../../assets/dashboard/sarah.jpg";
import michael from "../../assets/dashboard/michael.jpg";
import emily from "../../assets/dashboard/emily.jpg";
import james from "../../assets/dashboard/james.jpg";
import alex from "../../assets/dashboard/alex.jpg";

const users = [
  { name: "Sarah Johnson", role: "Senior Designer · Designer", img: sarah },
  { name: "Michael Chen", role: "Finance · Finance Head", img: michael },
  { name: "Emily Rodriguez", role: "Customer support · Support", img: emily },
  { name: "James Wilson", role: "DevOps Engineer · Infrastructure", img: james },
  { name: "Alex Turner", role: "UI/UX Designer · Design", img: alex },
];

export default function TeamManagement({ teams = [] }) {
  const isEmpty = teams.length === 0;
  const [openModal, setOpenModal] = useState(false);



const [selectedColor, setSelectedColor] = useState(0);
const [selectedLeader, setSelectedLeader] = useState(0);
const [selectedMembers, setSelectedMembers] = useState(["Sarah","Michael"]);

const [teamName, setTeamName] = useState("");
const [description, setDescription] = useState("");
const [errors, setErrors] = useState({});

const [teamList, setTeamList] = useState([
  {
    name: "Support Alpha",
    leader: users[2],
    color: 0,
    members: ["Emily", "James"],
    tickets: 14,
    description: "Front-line customer support handling billing, accounts, and general inquiries",
  },
  {
    name: "Engineering Core",
    leader: users[0],
    color: 1,
    members: ["Sarah", "Alex"],
    tickets: 22,
    description: "Technical issues, bugs, performance problems, and API integrations",
  },
  {
    name: "Product & Design",
    leader: users[1], // Michael
    color: 2,
    members: ["Michael", "Emily"],
    tickets: 8,
    description: "Feature requests, UX issues, product feedback, and design improvements",
  },
  {
    name: "DevOps & Infra",
    leader: users[3], // James
    color: 3,
    members: ["James", "Alex"],
    tickets: 11,
    description: "Deployment, monitoring, security, SSO, and infrastructure-related tickets",
  },
]);

const totalTeams = teamList.length;

const totalMembers = teamList.reduce(
  (acc, team) => acc + team.members.length,
  0
);

const totalTickets = teamList.reduce(
  (acc, team) => acc + team.tickets,
  0
);

const handleCreateTeam = () => {
  let newErrors = {};

  if (!teamName.trim()) newErrors.teamName = "Team name is required";

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) return;

  const newTeam = {
  name: teamName,
  leader: users[selectedLeader],
  color: selectedColor,
  members: selectedMembers,
  tickets: Math.floor(Math.random() * 20) + 1,
  description: description || "No description provided",
};

  setTeamList((prev) => [...prev, newTeam]);
  setOpenModal(false);

  // reset
  setTeamName("");
  setDescription("");
};

const [deleteIndex, setDeleteIndex] = useState(null);
const [openDeleteModal, setOpenDeleteModal] = useState(false);

const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);

const handleDeleteConfirm = () => {
  setTeamList(prev => prev.filter((_, idx) => idx !== deleteIndex));

  setOpenDeleteModal(false);
  setDeleteIndex(null);

  // show success popup
  setShowDeleteSuccess(true);

  // auto hide after 2 seconds
  setTimeout(() => {
    setShowDeleteSuccess(false);
  }, 2000);
};

const [openMembersModal, setOpenMembersModal] = useState(false);
const [activeTeamIndex, setActiveTeamIndex] = useState(null);
const [tempMembers, setTempMembers] = useState([]);

const handleSaveMembers = () => {
  setTeamList(prev =>
    prev.map((team, idx) =>
      idx === activeTeamIndex
        ? {
            ...team,
            members: tempMembers,
            leader:
  users.find(
    u => u.name.split(" ")[0] === tempMembers[0]
  ) || team.leader,
          }
        : team
    )
  );

  setOpenMembersModal(false);
};

const [openLeaderModal, setOpenLeaderModal] = useState(false);
const [selectedNewLeader, setSelectedNewLeader] = useState(null);

const [scale, setScale] = useState(1);

useEffect(() => {
  const updateScale = () => {
    const screenH = window.innerHeight;
    const modalH = 900; // approx your modal height

    const scaleValue = Math.min(1, screenH / modalH - 0.05);
    setScale(scaleValue);
  };

  updateScale();
  window.addEventListener("resize", updateScale);
  return () => window.removeEventListener("resize", updateScale);
}, []);


  return (
    <div className="w-full min-h-screen bg-[#f6f7fb] dark:bg-[#0F172A] flex justify-center transition-all duration-700 animate-[fadeIn_.6s_ease]">
      
      {/* MAIN WRAPPER (4K Friendly) */}
      <div className="
  w-full
  max-w-[1440px]
  2xl:max-w-full
  3xl:max-w-full
  mx-auto
  px-0 md:px-0 2xl:px-0
  py-0
  space-y-8
">

        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between h-[68px] animate-[fadeUp_.6s_ease]">
          
{/* LEFT */}
<div className="flex flex-col">
  
  {/* ROW 1 → ICON + HEADLINE */}
  <div className="flex items-center gap-3">
    
    {/* ICON */}
    <div className="w-[40px] h-[40px] flex items-center justify-center rounded-lg ">
      <Users
  className="text-blue-600"
  size={30}
/>
    </div>

    {/* HEADLINE */}
  <h1 className="
text-2xl
md:text-3xl
xl:text-4xl
2xl:text-5xl
font-bold
leading-[40px]
tracking-[0px]
text-gray-900
dark:text-white
transition-colors">
  Team Management
</h1>
  </div>

  {/* ROW 2 → SUBTITLE (aligned under headline) */}
  <p className="text-[13px] text-gray-500 dark:text-gray-400 leading-[20px] ml-[0px] mt-1 max-w-[420px]">
    Create teams, assign leaders, and manage member workloads
  </p>

</div>

          {/* BUTTON (156x40) */}
          <button
  onClick={() => setOpenModal(true)}
  className="
w-[156px]
h-[40px]
rounded-[14px]
bg-blue-500
text-white
shadow-[0_10px_25px_rgba(59,130,246,0.45)]
hover:shadow-[0_12px_30px_rgba(59,130,246,0.55)]
hover:-translate-y-1
hover:scale-[1.03]
active:scale-95
transition-all duration-300
text-sm font-medium
"
>
  + Create Team
</button>
        </div>

        {/* ================= CARDS ================= */}
       <div className="
  grid
  grid-cols-2
  md:grid-cols-4
  2xl:grid-cols-4
  gap-4 md:gap-5 2xl:gap-6
">
          {[
           
  {
    label: "Total Teams",
    value: totalTeams,
    color: "text-purple-500",
  },
  {
    label: "Team Members",
    value: totalMembers,
    color: "text-blue-500",
  },
  {
    label: "Online Now",
    value: Math.min(totalMembers, 4),
    color: "text-green-500",
  },
  {
    label: "Active Tickets",
    value: totalTickets,
    color: "text-orange-500",
  },

          ].map((item, i) => (
            <div
  key={i}
  style={{
    animationDelay: `${i * 120}ms`,
  }}
  className="
h-[98px]
bg-white dark:bg-[#111827]
border border-gray-200 dark:border-[#1E293B]
rounded-[16px]
px-[21px]
py-[21px]
shadow-sm
flex flex-col items-center justify-center text-center
transition-all duration-500
hover:-translate-y-2
hover:scale-[1.03]
hover:shadow-2xl
animate-[fadeIn_.7s_ease]
"
>
              <p
  className={`
    text-xl
    md:text-2xl
    2xl:text-3xl
    font-semibold
    ${item.color}

    transition-all duration-500
    group-hover:scale-110
  `}
>
                {item.value}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* ================= SEARCH ================= */}
        <div className="max-w-[420px]">
          <div className="
flex items-center gap-2
bg-white dark:bg-[#111827]
border border-gray-200 dark:border-[#1E293B]
rounded-xl px-3 h-[42px]
shadow-sm
">
            <Search size={16} className="text-purple-400" />
            <input
              type="text"
              placeholder="Search teams..."
              className="
w-full text-sm outline-none bg-transparent
text-gray-900 dark:text-gray-200
placeholder:text-gray-400
dark:placeholder:text-gray-500
"
            />
          </div>
        </div>

        {/* ================= MAIN CONTAINER ================= */}
       <div className="w-full">
  {teamList.length === 0 ? (
    // EMPTY STATE
    <div className="flex flex-col items-center justify-center gap-3 text-center h-[300px]">
      <div className="w-[48px] h-[48px] flex items-center justify-center rounded-full bg-gray-100 dark:bg-[#111827]">
        <UserCog className="text-gray-400" size={35} />
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        No team were created yet
      </p>
    </div>
  ) : (
    // TEAM CARDS GRID
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {teamList.map((team, i) => (
        <div
  key={i}
  style={{
    animationDelay: `${i * 150}ms`,
  }}
 className="
group
w-full
min-h-[300px]
rounded-[16px]
border border-gray-200 dark:border-[#1E293B]
bg-white dark:bg-[#111827]
overflow-hidden
shadow-sm
transition-all duration-500 ease-out
hover:-translate-y-3
hover:scale-[1.015]
hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)]
hover:border-blue-200
dark:hover:border-blue-500/40
animate-[fadeIn_.7s_ease]
"
>
          {/* HEADER GRADIENT */}
          <div
            className="h-[90px] p-4 text-white flex flex-col justify-between"
            style={{
              background:
                team.color === 0
                  ? "linear-gradient(to right, #3b82f6, #06b6d4)"
                  : team.color === 1
                  ? "linear-gradient(to right, #9333ea, #ec4899)"
                  : team.color === 2
                  ? "linear-gradient(to right, #ec4899, #f97316)"
                  : "linear-gradient(to right, #f97316, #ef4444)",
            }}
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
  <div className="flex items-center gap-2">
  {i === 0 && <Shield size={18} />}
  {i === 1 && <Settings size={18} />}
  {i === 2 && <Sparkles size={18} />}
  {i === 3 && <Rocket size={18} />}

  <h3 className="font-semibold text-[16px]">{team.name}</h3>
</div>
</div>
             <div
  onClick={() => {
  setDeleteIndex(i);
  setOpenDeleteModal(true);
}}
  className="
w-[26px]
h-[26px]
flex
items-center
justify-center

rounded-[10px]

bg-white/10
backdrop-blur-sm

transition-all duration-300 ease-out

hover:bg-red-500
hover:shadow-[0_8px_20px_rgba(239,68,68,0.45)]
hover:scale-125
hover:rotate-6

active:scale-95

cursor-pointer
"
>
  <Trash2
  size={14}
  className="
  text-white

  transition-all duration-300

  group-hover:rotate-12
"
/>
</div>
            </div>

            <p className="text-xs opacity-90">
  {team.members.length} members · {team.tickets} active tickets
</p>
          </div>

          {/* BODY */}
          <div
  className="
    p-4
    space-y-3

    transition-all duration-500
  "
>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              {team.description}
            </p>

            {/* LEADER */}
            <div
  className="
    flex items-center gap-3
    border border-yellow-300 dark:border-[#1E293B]
bg-yellow-50 dark:bg-[#172033]
    rounded-xl
    px-4 py-3

    transition-all duration-500

    hover:scale-[1.02]
    hover:shadow-lg
  "
>

  {/* CROWN LEFT */}
  <Crown size={18} className="text-orange-500" />

  {/* AVATAR */}
  <img
    src={team.leader.img}
    className="w-10 h-10 rounded-full border-2 border-white dark:border-[#334155]"
  />

  {/* TEXT */}
  <div className="flex flex-col">
    <p className="text-sm font-semibold text-gray-800 dark:text-white">
      {team.leader.name}
    </p>
    <p className="text-xs text-gray-500 dark:text-gray-400">
      Team Leader
    </p>
  </div>



            </div>

            {/* MEMBERS */}
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {team.members.map((m, idx) => {
  const user = users.find(u => u.name.includes(m));
  return (
    <img
      key={idx}
      src={user?.img}
      className="
w-6 h-6
rounded-full
border
border-white
dark:border-[#1E293B]

transition-all duration-300

hover:scale-125
hover:-translate-y-1
hover:z-20
"
    />
  );
})}
              </div>

          <div
 
  className="flex items-center gap-1 text-xs font-medium text-purple-600 dark:text-purple-400 cursor-pointer hover:underline"
>
  <span>View members</span>
  <ChevronRight size={14} />
</div>  </div>

            {/* BUTTONS */}
            <div className="flex gap-2 pt-2">
           <button
  onClick={() => {
    setActiveTeamIndex(i);
    setSelectedNewLeader(team.leader.name.split(" ")[0]);
    setOpenLeaderModal(true);
  }}
  className="
flex-1
flex items-center justify-center gap-2
text-xs
rounded-lg
py-2
border border-purple-200
dark:border-purple-900
text-purple-600 dark:text-purple-400
bg-purple-50
dark:bg-[#172033]

transition-all duration-300

hover:bg-purple-100
hover:scale-[1.03]
hover:-translate-y-1
hover:shadow-lg
"
>
  <Crown size={14} />
  Assign Leader
</button>

<button
  onClick={() => {
    setActiveTeamIndex(i);
    setTempMembers(team.members); // load existing members
    setOpenMembersModal(true);
  }}
className="
flex-1
flex items-center justify-center gap-2
text-xs
rounded-lg
py-2
border border-blue-200
dark:border-blue-900
text-blue-600
bg-blue-50
dark:bg-[#172033]

transition-all duration-300

hover:bg-blue-100
hover:scale-[1.03]
hover:-translate-y-1
hover:shadow-lg
"
>
  <UserPlus size={14} />
  Add Members
</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

      </div>
      {openModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    
    {/* MODAL */}
<div
  className="
    w-[600px]
    2xl:w-[700px]
    bg-white dark:bg-[#111827] rounded-[16px] border border-gray-200 dark:border-[#1E293B] shadow-xl
    px-5 py-6 space-y-5
  "
  style={{
    transform: `scale(${scale})`,
    transformOrigin: "center",
  }}
>
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
            <Users className="text-purple-600 dark:text-purple-400" size={18} />
          </div>
          <h2 className="text-[18px] font-semibold text-gray-900 dark:text-white">
            Create New Team
          </h2>
        </div>

        <button onClick={() => setOpenModal(false)} className="
text-gray-900 dark:text-gray-300
hover:text-gray-600 dark:hover:text-white
">
          ✕
        </button>
      </div>

      {/* FORM */}
      <div className="space-y-4">

        {/* TEAM NAME */}
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-400">Team Name *</label>
         <input
  value={teamName}
  onChange={(e) => setTeamName(e.target.value)}
  placeholder="e.g. Support Alpha"
  className={`mt-1 w-full h-[42px]
px-3 rounded-xl
border border-gray-200 dark:border-[#1E293B]
bg-gray-50 dark:bg-[#172033]
text-sm
text-gray-900 dark:text-white
outline-none ${
    errors.teamName ? "border-red-500" : "border-gray-200"
  } bg-gray-50`}
/>

{errors.teamName && (
  <p className="text-xs text-red-500 mt-1">{errors.teamName}</p>
)}
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-400">
  Description
</label>

<input
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  placeholder="What does this team handle?"
  className="
mt-1 w-full h-[42px]
px-3 rounded-xl
border border-gray-200 dark:border-[#1E293B]
bg-gray-50 dark:bg-[#172033]
text-sm
text-gray-900 dark:text-white
placeholder:text-gray-400
outline-none
"
/>
        </div>

       {/* TEAM COLOR */}
<div>
  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
    Team Color
  </label>

  <div className="flex gap-3 mt-2">
    {["bg-blue-500","bg-purple-500","bg-pink-500","bg-orange-500","bg-green-500","bg-red-500"].map((c,i)=>(
      <div
        key={i}
        onClick={() => setSelectedColor(i)}
        className={`
          w-8 h-8 rounded-full cursor-pointer transition-all duration-200
          ${c}
          ${
            selectedColor === i
              ? "ring-4 ring-offset-2 dark:ring-offset-[#111827] ring-blue-400 scale-110"
              : "hover:scale-105"
          }
        `}
      />
    ))}
  </div>
</div>

        {/* TEAM LEADER */}
        <div>
          <label className="text-sm text-gray-600">Team Leader *</label>

      {users.map((user, i) => (
  <div
    key={i}
    onClick={() => setSelectedLeader(i)}
    className={`
      flex items-center justify-between mt-2 p-3 rounded-xl cursor-pointer transition-all duration-200 border
      ${
        selectedLeader === i
          ? "border-blue-500 bg-blue-50 dark:bg-[#1A2942] shadow-sm scale-[1.01]"
          : "border-gray-200 dark:border-[#1E293B] bg-gray-50 dark:bg-[#172033] hover:border-gray-300 dark:hover:border-[#334155]"
      }
    `}
  >
    <div className="flex items-center gap-3">
      <img src={user.img} className="w-8 h-8 rounded-full object-cover" />
      <div>
        <p className="text-sm font-medium text-gray-800 dark:text-white">{user.name}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{user.role}</p>
      </div>
    </div>

    {selectedLeader === i && (
      <Crown size={18} className="text-orange-500 stroke-[2]" />
    )}
  </div>
))}
        </div>

        {/* ADDITIONAL MEMBERS */}
        <div>
          <label className="text-sm text-gray-600">Additional Members</label>

          <div className="flex flex-wrap gap-2 mt-2">
            {["Sarah","Michael","Emily","James","Alex"].map((m,i)=> {
  const isSelected = selectedMembers.includes(m);

  return (
    <span
      key={i}
      onClick={() => {
        setSelectedMembers(prev =>
          isSelected ? prev.filter(x => x !== m) : [...prev, m]
        );
      }}
      className={`
        px-4 py-1.5 text-xs rounded-full cursor-pointer transition-all duration-200 border
        ${
          isSelected
            ? "bg-blue-500 dark:bg-blue-600 text-white border-blue-500 shadow-sm"
            : "bg-white dark:bg-[#172033] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-[#1E293B] hover:border-blue-300"
        }
      `}
    >
      {isSelected && "✓ "} {m}
    </span>
  );
})}
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <div className="flex justify-between gap-3 pt-4 border-t border-gray-200 dark:border-[#1E293B]">
        <button
          onClick={() => setOpenModal(false)}
          className="
flex-1 h-[42px]
rounded-xl
border border-gray-200 dark:border-[#1E293B]
bg-white dark:bg-[#172033]
text-sm
text-gray-600 dark:text-gray-300
"
        >
          Cancel
        </button>

       <button onClick={handleCreateTeam} className="
flex-1 h-[42px] rounded-xl 
bg-gradient-to-r from-blue-500 to-indigo-500 
text-white text-sm font-medium
shadow-[0_10px_25px_rgba(59,130,246,0.45)]
  hover:shadow-[0_12px_30px_rgba(59,130,246,0.55)]
  hover:-translate-y-[1px]
  transition-all duration-300
">
  + Create Team
</button>
      </div>
    </div>
  </div>
)}

{openDeleteModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

    <div className="w-[500px] bg-white dark:bg-[#111827] rounded-2xl shadow-xl p-6">

      {/* HEADER */}
      <div className="flex justify-between items-start">
        <h2 className="text-red-500 dark:text-red-400 text-xl font-semibold">
          Do you need to delete this Team?
        </h2>

        <button
          onClick={() => setOpenDeleteModal(false)}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors dark:hover:text-white"
        >
          ✕
        </button>
      </div>

      {/* SUBTEXT */}
      <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
        This action will delete which you created
      </p>

      {/* ACTIONS */}
      <div className="flex justify-end gap-3 mt-6">

        <button
          onClick={() => setOpenDeleteModal(false)}
          className="
px-5 py-2 rounded-lg
border border-gray-200 dark:border-[#1E293B]
bg-white dark:bg-[#172033]
text-gray-600 dark:text-gray-300
hover:bg-gray-100 dark:hover:bg-[#1E293B]
"
        >
          Cancel
        </button>

        <button
          onClick={handleDeleteConfirm}
          className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
        >
          Delete
        </button>

      </div>
    </div>
  </div>
)}

{showDeleteSuccess && (
  <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50">

    <div className="
flex
items-center
gap-3

bg-white dark:bg-[#111827]
border border-gray-200 dark:border-[#1E293B]

shadow-[0_20px_40px_rgba(0,0,0,0.12)]

rounded-xl

px-5 py-3

min-w-[280px]

animate-[popup_.4s_cubic-bezier(0.16,1,0.3,1)]

transition-all duration-300

hover:scale-[1.02]
">

      {/* ICON */}
      <div className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30
text-green-600 dark:text-green-400 font-bold">
        ✓
      </div>

      {/* TEXT */}
      <p className="text-sm font-medium text-gray-800 dark:text-white">
        Team deleted successfully
      </p>

    </div>
  </div>
)}

{openMembersModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm overflow-hidden">

  <div className="w-[520px] bg-white  dark:bg-[#111827] rounded-2xl shadow-xl p-4 space-y-3">

      {/* HEADER */}
      <div className="flex justify-between items-center">

  {/* LEFT */}
  <div className="flex items-center gap-3">
    
    {/* ICON BOX */}
    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
      <UserPlus className="text-blue-600" size={18} />
    </div>

    {/* TEXT */}
    <div>
      <h2 className="text-[15px] font-semibold text-gray-900 dark:text-white">
        Manage Members
      </h2>
      <p className="text-[11px] text-gray-500 dark:text-gray-400">
        {teamList[activeTeamIndex]?.name}
      </p>
    </div>
  </div>  


  {/* CLOSE */}
  <button
    onClick={() => setOpenMembersModal(false)}
    className="text-gray-400 hover:text-gray-600 text-lg"
  >
    ✕
  </button>
</div>

      {/* INFO */}
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Toggle members on or off. The team leader is always included and cannot be removed here.
      </div>

      {/* COUNT BAR */}
      <div className="flex justify-between items-center bg-blue-50 dark:bg-[#1A2942] border border-blue-200 dark:border-[#1E293B] px-4 py-2 rounded-xl text-sm">
        <span>{tempMembers.length} members selected</span>
        <div className="flex gap-3 text-blue-600 dark:text-blue-400 cursor-pointer text-xs">
          <span onClick={() => setTempMembers(users.map(u => u.name.split(" ")[0]))}>All</span>
          <span onClick={() => setTempMembers([])}>None</span>
        </div>
      </div>

      {/* USERS LIST (NO SCROLL) */}
      <div className="space-y-3">
        {users.map((user, i) => {
          const shortName = user.name.split(" ")[0];
          const isSelected = tempMembers.includes(shortName);

          return (
            <div
  key={i}
  onClick={() => {
    if (isSelected && shortName === tempMembers[0]) return;

    setTempMembers(prev =>
      isSelected
        ? prev.filter(m => m !== shortName)
        : [...prev, shortName]
    );
  }}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition
                ${
                  isSelected
                    ? "border-blue-500 bg-blue-50 dark:bg-[#1A2942]"
                    : "border-gray-200 dark:border-[#1E293B] bg-gray-50 dark:bg-[#172033]"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <img src={user.img} className="w-8 h-8 rounded-full" />
                <div>
                  <div className="flex items-center gap-2">
  <p className="text-[13px] font-medium text-gray-900 dark:text-white">
  {user.name}
</p>

  {/* LEADER TAG */}
  {tempMembers[0] === shortName && (
    <span className="flex items-center gap-1 text-[10px] px-2 py-[2px] rounded-full  bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-medium">
      <Crown size={10} />
      Leader
    </span>
  )}
</div>
<p className="text-[11px] text-gray-500 dark:text-gray-400">{user.role}</p>
                </div>
              </div>

              {isSelected && (
                <div className="w-6 h-6 bg-blue-500 text-white flex items-center justify-center rounded-full">
  <Check size={14} strokeWidth={3} />
</div>
              )}
            </div>
          );
        })}
      </div>

      {/* FOOTER */}
      <div className="flex gap-3 pt-3">
        <button
          onClick={() => setOpenMembersModal(false)}
          className="
flex-1 h-[42px]
rounded-xl
border border-gray-200 dark:border-[#1E293B]
bg-white dark:bg-[#172033]
text-gray-600 dark:text-gray-300
"
        >
          Cancel
        </button>

        <button
          onClick={handleSaveMembers}
          className="flex-1 h-[42px] rounded-xl bg-blue-500 text-white shadow-[0_10px_25px_rgba(59,130,246,0.45)]
  hover:shadow-[0_12px_30px_rgba(59,130,246,0.55)]
  hover:-translate-y-[1px]
  transition-all duration-300"
        >
          <div className="flex items-center justify-center gap-2">
  <UserCheck size={16} />
  Save Members
</div>
        </button>
      </div>

    </div>
  </div>
)}


{openLeaderModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

    <div className="w-[460px] bg-white dark:bg-[#111827] rounded-2xl shadow-xl p-4 space-y-3">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
            <Crown className="text-orange-500" size={16} />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-gray-900 dark:text-white">
              Assign Team Leader
            </h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              {teamList[activeTeamIndex]?.name}
            </p>
          </div>
        </div>

        <button
          onClick={() => setOpenLeaderModal(false)}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          ✕
        </button>
      </div>

      {/* INFO */}
      <p className="text-[11px] text-gray-500 dark:text-gray-400">
        Select a member to become the new team leader. The previous leader remains a member.
      </p>

      {/* CURRENT LEADER */}
      <div className="border border-orange-300 dark:border-orange-900 bg-orange-50 dark:bg-orange-900/20 rounded-lg p-2.5 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <img
            src={teamList[activeTeamIndex]?.leader.img}
            className="w-7 h-7 rounded-full"
          />
          <div>
            <p className="text-[10px] text-orange-600 dark:text-orange-400 font-medium">
              CURRENT LEADER
            </p>
            <p className="text-[13px] font-medium text-gray-500 dark:text-gray-400">
              {teamList[activeTeamIndex]?.leader.name}
            </p>
          </div>
        </div>

        <Crown size={14} className="text-orange-500" />
      </div>

      {/* SELECT NEW LEADER */}
      <div className="space-y-2">
        <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">
          SELECT NEW LEADER
        </p>

        {users.map((user, i) => {
          const shortName = user.name.split(" ")[0];
          const isSelected = selectedNewLeader === shortName;

          return (
            <div
              key={i}
              onClick={() => setSelectedNewLeader(shortName)}
              className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition
                ${
                  isSelected
                    ? "border-orange-500 dark:border-orange-400 bg-orange-50 dark:bg-orange-900/20"
                    : "border-gray-200 dark:border-[#1E293B] bg-gray-50 dark:bg-[#172033]"
                }
              `}
            >
              <div className="flex items-center gap-2">
                <img src={user.img} className="w-7 h-7 rounded-full" />
                <div>
                  <p className="text-[13px] font-medium text-gray-  00 dark:text-white">{user.name}</p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">{user.role}</p>
                </div>
              </div>

              {isSelected ? (
                <Crown size={14} className="text-orange-500" />
              ) : (
                <div className="w-4 h-4 border rounded-full" />
              )}
            </div>
          );
        })}
      </div>

      {/* FOOTER */}
      <div className="flex gap-2 pt-2">
        <button
          onClick={() => setOpenLeaderModal(false)}
          className="flex-1 h-[36px] rounded-lg border border-gray-200 dark:border-[#1E293B] bg-white dark:bg-[#172033] text-gray-700 dark:text-gray-300 transition-colors"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            setTeamList(prev =>
              prev.map((team, idx) =>
                idx === activeTeamIndex
                  ? {
                      ...team,
                      leader: users.find(
                        u => u.name.split(" ")[0] === selectedNewLeader
                      ),
                    }
                  : team
              )
            );

            setOpenLeaderModal(false);
          }}
          className="flex-1 h-[36px] rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 text-white text-[13px] font-medium flex items-center justify-center gap-2"
        >
          <Crown size={14} />
          Assign Leader
        </button>
      </div>

    </div>
  </div>
)}

  </div>
  );
}