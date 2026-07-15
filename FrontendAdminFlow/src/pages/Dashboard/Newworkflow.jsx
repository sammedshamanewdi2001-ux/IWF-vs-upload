import React from "react";
import ReactFlow, {
  Background,
  Controls,
  Handle,
  Position,
  BezierEdge,
} from "reactflow";
import "reactflow/dist/style.css";
import { ChevronLeft, Workflow } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  Save,
  Zap,
  RefreshCcw,
  GitBranch,
  Clock,
  Filter,
  AlertCircle,
  User,
  Bell,
  Mail,
  MessageSquare,
  Trash2,
} from "lucide-react";

import { Brain, X } from "lucide-react";
import toast from "../../utils/toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:8000";

function Topbar({ onSave, onTest, isSaving, isTesting }) {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-[#F9FAFB] dark:bg-[#111827] border-b border-gray-200 dark:border-gray-700">


      <div className="flex items-center gap-3">


        <div
          className="p-2 rounded-lg cursor-pointer"
          onClick={() => navigate("/work")}
        >
          <ChevronLeft size={18} className="text-gray-600  dark:text-white " />
        </div>

        <div className=" ">
          {<Workflow className=" text-blue-500" size={25} />}
        </div>

        <div>
          <h1 className="text-[15px] font-semibold text-gray-800 dark:text-white">
            Workflow Builder
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-300">
            Visual drag-and-drop automation canvas
          </p>
        </div>
      </div>


      <div className="flex items-center gap-3">


        <button type="button" onClick={onTest} disabled={isTesting || isSaving} className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm disabled:cursor-not-allowed disabled:opacity-60">
  {isTesting ? <RefreshCcw size={14} className="animate-spin text-green-500" /> : <Play size={14} className="text-green-500" />}
  {isTesting ? "Running..." : "Test Run"}
</button>


        <button type="button" onClick={onSave} disabled={isSaving || isTesting} className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
          {isSaving ? <RefreshCcw size={14} className="animate-spin" /> : <Save size={14} />}
          {isSaving ? "Saving..." : "Save Workflow"}
        </button>
      </div>
    </div>
  );
}

const Item = ({ icon: Icon, label, color }) => (
  <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1F2937] hover:bg-gray-50 dark:hover:bg-[#374151]">
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 flex items-center justify-center rounded-full ${color}`}>
        {React.createElement(Icon, { size: 14, className: "text-white" })}
      </div>
      <span className="text-sm text-gray-700 dark:text-white">{label}</span>
    </div>
    <span className="text-gray-400 dark:text-gray-500 text-lg">+</span>
  </div>
);

const Section = ({ title, children }) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <p className="text-[11px] text-gray-400">{title}</p>
      <span className="text-gray-400">+</span>
    </div>
    {children}
  </div>
);

const Sidebar = () => (

  <div className="w-60 bg-[#F8FAFC] dark:bg-[#111827] border-r border-gray-200 dark:border-gray-700 p-4">

    {/* SAVED */}
    <div className="mb-6">
      <p className="text-[12px] dark:text-white text-gray-800 mb-1 ">SAVED WORKFLOWS</p>

      <div className="flex justify-between   rounded-xl mb-2">
        <div className="  p-3 rounded-lg">
  <p className="text-sm font-semibold text-purple-700 dark:text-purple-400">
    Auto-Assign on Create
  </p>
  <p className="text-xs text-gray-500 dark:text-gray-400">
    4 nodes · 2m ago
  </p>
</div>
        <div className="w-2 h-2 bg-green-500 rounded-full" />
      </div>
      <div className="flex justify-between p-3  rounded-xl mb-2">
        <div>
          <p className="text-sm font-semibold ">
            SLA Breach Alert

          </p>
          <p className="text-xs text-gray-500">3 nodes · 15m ago</p>
        </div>
        <div className="w-2 h-2 bg-green-500 rounded-full" />
      </div>
      <div className="flex justify-between p-3 rounded-xl mb-2 dark:hover:bg-[#1F2937]">
        <div>
          <p className="text-sm font-semibold dark:text-white">
            Critical Escalation
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">5 nodes · 1d ago</p>
        </div>
        <div className="w-2 h-2 bg-gray-300 rounded-full" />
      </div>
      <div className="flex justify-between p-3  rounded-xl mb-2">
        <div>
          <p className="text-sm font-semibold ">
            Weekly Report Dispatch

          </p>
          <p className="text-xs text-gray-500">2 nodes · 7d ago</p>
        </div>
        <div className="w-2 h-2 bg-green-500 rounded-full" />
      </div>
    </div>

    {/* TRIGGERS */}
    <Section title="TRIGGERS">
      <Item icon={Zap} label="Ticket Created" color="bg-purple-500" />
      <Item icon={RefreshCcw} label="Ticket Updated" color="bg-blue-500" />
      <Item icon={GitBranch} label="Priority Changed" color="bg-orange-500" />
      <Item icon={Clock} label="Scheduled Time" color="bg-green-500" />
    </Section>

    {/* CONDITIONS */}
    <Section title="CONDITIONS">
      <Item icon={Filter} label="Check Category" color="bg-yellow-500" />
      <Item icon={GitBranch} label="Check Priority" color="bg-yellow-500" />
      <Item icon={User} label="Is Unassigned?" color="bg-yellow-500" />
      <Item icon={AlertCircle} label="SLA at Risk?" color="bg-red-500" />
    </Section>

    {/* ACTIONS */}
    <Section title="ACTIONS">
      <Item icon={User} label="Auto-Assign" color="bg-green-500" />
      <Item icon={Mail} label="Send Email" color="bg-green-500" />
      <Item icon={MessageSquare} label="Slack Notify" color="bg-green-500" />
      <Item icon={Bell} label="Push Alert" color="bg-green-500" />
      <Item icon={AlertCircle} label="Escalate Ticket" color="bg-red-500" />
    </Section>
  </div>
);



const getConfig = (type) => {
  switch (type) {
    case "TRIGGER":
      return {
        color: "bg-green-500",
        icon: <Zap size={14} />,
        label: "Trigger Node",
      };
    case "CONDITION":
      return {
        color: "bg-orange-500",
        icon: <Filter size={14} />,
        label: "Condition Node",
      };
    case "ACTION":
      return {
        color: "bg-blue-500",
        icon: <User size={14} />,
        label: "Action Node",
      };
    case "AI":
      return {
        color: "bg-purple-500",
        icon: <Brain size={14} />,
        label: "AI Node",
      };
    default:
      return {};
  }
};

const Input = ({ label, placeholder }) => (
  <div className="mb-3">
    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
      {label}
    </p>

    <input
      placeholder={placeholder}
      className="
        w-full px-3 py-2 rounded-lg border
        border-gray-300 dark:border-gray-600
        bg-gray-50 dark:bg-[#1F2937]
        text-gray-900 dark:text-white
        placeholder:text-gray-400 dark:placeholder:text-gray-500
        text-sm outline-none
        focus:ring-2 focus:ring-blue-500
      "
    />
  </div>
);

const PropertiesPanel = ({ node, edges, nodes, onClose }) => {
  if (!node) return null;

  const { color, icon, label } = getConfig(node.data.type);
  const connections = edges
    .filter((edge) => edge.source === node.id || edge.target === node.id)
    .map((edge) => {
      const isOutgoing = edge.source === node.id;
      const connectedNodeId = isOutgoing ? edge.target : edge.source;
      const connectedNode = nodes.find((item) => item.id === connectedNodeId);
      return {
        id: edge.id,
        direction: isOutgoing ? "To" : "From",
        label: connectedNode?.data?.title || `Node ${connectedNodeId}`,
      };
    });

  return (
    <div className="w-80 bg-white dark:bg-[#111827] border-l border-gray-200 dark:border-gray-700 p-4 shadow-lg">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white ${color}`}>
            {icon}
          </div>
          <div>
            <h2 className="font-semibold text-gray-800 dark:text-white">Properties</h2>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Trash2 size={16} className="text-red-400 cursor-pointer" />
          <X size={16} onClick={onClose} className="cursor-pointer text-gray-500" />
        </div>
      </div>

      {/* NODE LABEL */}
      <Input label="Node Label" placeholder={node.data.title} />

      {/* DYNAMIC SECTIONS */}
      {node.data.type === "TRIGGER" && (
        <>
          <h3 className="text-xs font-semibold text-gray-500 mb-2">
            TRIGGER CONFIGURATION
          </h3>
          <Input label="Event Type" placeholder="e.g., webhook.received" />
          <Input label="Source" placeholder="e.g., Stripe, Jira, Manual" />
          <Input label="Filter Expression" placeholder="e.g., payload.amount > 100" />
        </>
      )}

      {node.data.type === "CONDITION" && (
        <>
          <h3 className="text-xs font-semibold text-gray-500 mb-2">
            CONDITION CONFIGURATION
          </h3>
          <Input label="Condition Expression" placeholder='e.g., data.status === "approved"' />
          <Input label="True Branch Label" placeholder="e.g., Approved" />
          <Input label="False Branch Label" placeholder="e.g., Rejected" />
        </>
      )}

      {node.data.type === "ACTION" && (
        <>
          <h3 className="text-xs font-semibold text-gray-500 mb-2">
            ACTION CONFIGURATION
          </h3>
          <Input label="Action Type" placeholder="e.g., send_email" />
          <Input label="Target" placeholder="e.g., user@email.com" />
          <Input label="Template / Payload" placeholder="e.g., welcome template" />
        </>
      )}

      {node.data.type === "AI" && (
        <>
          <h3 className="text-xs font-semibold text-gray-500 mb-2">
            AI DECISION CONFIGURATION
          </h3>
          <Input label="AI Model" placeholder="e.g., classification-v3" />
          <Input label="Input Field" placeholder="e.g., ticket.description" />
          <Input label="Confidence Threshold" placeholder="e.g., 0.85" />
          <Input label="Fallback Action" placeholder="e.g., route_to_human" />

          <div className="mt-3 p-3 bg-purple-50 text-purple-700 text-xs rounded-lg">
            <strong>AI Model Info</strong>
            <p className="mt-1">
              This node uses ML to make routing decisions. Confidence threshold determines fallback.
            </p>
          </div>
        </>
      )}

      {/* CONNECTIONS */}
      <div className="mt-5">
        <h3 className="text-xs font-semibold text-gray-500">
          CONNECTIONS
        </h3>
        {connections.length ? (
          <div className="mt-2 space-y-2">
            {connections.map((connection) => (
              <div key={connection.id} className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs dark:border-gray-700 dark:bg-[#1F2937]">
                <span className="font-medium text-gray-500 dark:text-gray-400">{connection.direction}:</span>{" "}
                <span className="text-gray-800 dark:text-gray-200">{connection.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">No connections</p>
        )}
      </div>
    </div>
  );
};
const CustomNode = ({ data }) => {
  return (
    <div className="w-72 rounded-2xl shadow-lg overflow-hidden relative bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700">

      {/* HEADER */}
      <div
        className={`flex items-center justify-between px-4 py-3 text-white ${data.gradient}`}
      >
        {/* LEFT */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            {data.icon}
          </div>
          <span className="text-xs font-semibold tracking-wide">
            {data.type}
          </span>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 opacity-90">
          {/* dots */}
          <div className="grid grid-cols-2 gap-[2px]">
            <span className="w-1 h-1 bg-white rounded-full"></span>
            <span className="w-1 h-1 bg-white rounded-full"></span>
            <span className="w-1 h-1 bg-white rounded-full"></span>
            <span className="w-1 h-1 bg-white rounded-full"></span>
            <span className="w-1 h-1 bg-white rounded-full"></span>
            <span className="w-1 h-1 bg-white rounded-full"></span>
          </div>


          <span
            className="text-sm cursor-pointer"
            onClick={() => alert("delete node")}
          >
            ✕
          </span>
        </div>
      </div>

      {/* BODY */}
      <div className="bg-gray-100 dark:bg-[#1F2937] px-4 py-3">
        <p className="text-sm font-semibold text-gray-800 dark:text-white">
          {data.title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {data.subtitle}
        </p>
      </div>

      {data.type !== "TRIGGER" && (
        <Handle
          type="target"
          position={Position.Left}
          className="!top-1/2 !-translate-y-1/2 !w-4 !h-4 !bg-gray-300 !border-2 !border-white"
        />
      )}

      <Handle
        type="source"
        position={Position.Right}
        className="!top-1/2 !-translate-y-1/2 !w-4 !h-4 !bg-purple-500 !border-2 !border-white"
      />
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

const nodes = [

  {
    id: "1",
    type: "custom",
    position: { x: 80, y: 60 },
    data: {
      type: "TRIGGER",
      title: "Ticket Created",
      subtitle: "Fires when a new ticket is submitted",
      gradient: "bg-gradient-to-r from-purple-500 to-purple-700",
      icon: <Zap size={14} />,
    },
  },
  {
    id: "2",
    type: "custom",
    position: { x: 80, y: 220 },
    data: {
      type: "CONDITION",
      title: "Check Category",
      subtitle: "Branch by ticket category (AI tag)",
      gradient: "bg-gradient-to-r from-orange-400 to-orange-600",
      icon: <Filter size={14} />,
    },
  },
  {
    id: "3",
    type: "custom",
    position: { x: 80, y: 380 },
    data: {
      type: "CONDITION",
      title: "Check Priority",
      subtitle: "Branch by priority level",
      gradient: "bg-gradient-to-r from-orange-400 to-orange-600",
      icon: <GitBranch size={14} />,
    },
  },


  {
    id: "4",
    type: "custom",
    position: { x: 420, y: 120 },
    data: {
      type: "ACTION",
      title: "Auto-Assign",
      subtitle: "Assign to AI-recommended agent",
      gradient: "bg-gradient-to-r from-green-500 to-green-700",
      icon: <User size={14} />,
    },
  },
  {
    id: "5",
    type: "custom",
    position: { x: 420, y: 280 },
    data: {
      type: "ACTION",
      title: "Slack Notify",
      subtitle: "Post to Slack channel",
      gradient: "bg-gradient-to-r from-green-500 to-green-700",
      icon: <MessageSquare size={14} />,
    },
  },
  {
    id: "6",
    type: "custom",
    position: { x: 420, y: 440 },
    data: {
      type: "ACTION",
      title: "Escalate Ticket",
      subtitle: "Escalate to team leader",
      gradient: "bg-gradient-to-r from-red-500 to-red-700",
      icon: <GitBranch size={14} />,
    },
  },
];
const edges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    type: "default",
    animated: true,
    style: {
      stroke: "#a78bfa",
      strokeWidth: 2,
      strokeDasharray: "5 5",
    },
  },
  {
    id: "e2-4",
    source: "2",
    target: "4",
    type: "default",
    animated: true,
    style: {
      stroke: "#a78bfa",
      strokeWidth: 2,
    },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    type: "default",
    animated: true,
    style: {
      stroke: "#a78bfa",
      strokeWidth: 2,
      strokeDasharray: "5 5",
    },
  },
  {
    id: "e3-5",
    source: "3",
    target: "5",
    type: "default",
    animated: true,
    style: {
      stroke: "#a78bfa",
      strokeWidth: 2,
    },
  },
  {
    id: "e3-6",
    source: "3",
    target: "6",
    type: "default",
    animated: true,
    style: {
      stroke: "#a78bfa",
      strokeWidth: 2,
      strokeDasharray: "5 5",
    },
  },
];

export default function App() {
  const [selectedNode, setSelectedNode] = React.useState(null);
  const [workflowId, setWorkflowId] = React.useState(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const [isTesting, setIsTesting] = React.useState(false);

  const saveWorkflow = async ({ silent = false } = {}) => {
    try {
      setIsSaving(true);
      const triggerNode = nodes.find((node) => node.data.type === "TRIGGER");
      const response = await fetch(`${API_BASE_URL}/workflows/`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: triggerNode?.data?.title || "Ticket Automation Workflow",
          workflow_code: `workflow_${Date.now()}`,
          trigger_type: "event_based",
          owner_team: "Automation",
          definition: { nodes, edges },
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.detail || "Unable to save the workflow.");
      const savedId = payload?.data?.id ?? payload?.id;
      if (!savedId) throw new Error("The server did not return a workflow ID.");
      setWorkflowId(savedId);
      if (!silent) toast.success("Workflow saved", triggerNode?.data?.title || "Ticket Automation Workflow");
      return savedId;
    } catch (saveError) {
      toast.error("Workflow save failed", saveError.message);
      return null;
    } finally {
      setIsSaving(false);
    }
  };

  const testWorkflow = async () => {
    try {
      setIsTesting(true);
      const id = workflowId || await saveWorkflow({ silent: true });
      if (!id) return;
      const response = await fetch(`${API_BASE_URL}/workflows/${id}/run`, { method: "POST", credentials: "include", headers: { Accept: "application/json" } });
      const payload = await response.json().catch(() => null);
      if (!response.ok || payload?.message === "Workflow not found") throw new Error(payload?.detail || payload?.message || "Unable to run the workflow.");
      toast.success("Test run completed", payload?.message || "Workflow executed successfully");
    } catch (testError) {
      toast.error("Test run failed", testError.message);
    } finally {
      setIsTesting(false);
    }
  };
  return (
    <div className="h-screen flex flex-col bg-white dark:bg-[#0B1120] text-gray-900 dark:text-white">

      <Topbar onSave={saveWorkflow} onTest={testWorkflow} isSaving={isSaving} isTesting={isTesting} />

      <div className="flex flex-1">
        <Sidebar />

        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={(event, node) => setSelectedNode(node)}
            defaultEdgeOptions={{
              type: "smoothstep",
              animated: true,
              style: {
                stroke: "#a78bfa",
                strokeWidth: 2,
                strokeDasharray: "5 5",
              },
            }}
          >
            <Background
              variant="dots"
              gap={20}
              size={4}
              color="#000000"
            />
            <Controls />
          </ReactFlow>
        </div>
        {selectedNode && (
          <PropertiesPanel
            node={selectedNode}
            edges={edges}
            nodes={nodes}
            onClose={() => setSelectedNode(null)}
          />
        )}
      </div>

    </div>

  );
}
