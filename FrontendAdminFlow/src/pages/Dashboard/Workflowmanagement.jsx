import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, CheckCircle2, LoaderCircle, MoreVertical, Pause, Play, Plus, Search, Workflow, XCircle, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "../../utils/toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:8000";
const MotionArticle = motion.article;

const filters = ["All", "Active", "Inactive", "Failed"];

function normaliseStatus(value) {
  const status = String(value || "Inactive").toLowerCase();
  if (["active", "running", "enabled"].includes(status)) return "Active";
  if (["failed", "error"].includes(status)) return "Failed";
  return "Inactive";
}

function formatLastRun(value) {
  if (!value) return "Never";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function normaliseWorkflow(workflow) {
  return {
    id: workflow.id ?? workflow.workflow_id,
    title: workflow.name ?? workflow.title ?? workflow.workflow_name ?? "Untitled workflow",
    description: workflow.description ?? workflow.workflow_code ?? "No description provided.",
    status: normaliseStatus(workflow.status ?? workflow.workflow_status),
    executions: workflow.total_executions ?? workflow.executions ?? workflow.execution_count ?? workflow.runs ?? 0,
    successRate: workflow.success_rate ?? workflow.successRate,
    trigger: workflow.trigger_type ?? workflow.trigger ?? "Not configured",
    lastRun: formatLastRun(workflow.last_run ?? workflow.last_executed_at ?? workflow.updated_at),
  };
}

export default function WorkflowManagement() {
  const navigate = useNavigate();
  const [workflows, setWorkflows] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const loadWorkflows = async () => {
    try {
      setIsLoading(true);
      setError("");
      const [workflowsResponse, statsResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/workflows/`, { credentials: "include", headers: { Accept: "application/json" } }),
        fetch(`${API_BASE_URL}/workflows/stats`, { credentials: "include", headers: { Accept: "application/json" } }),
      ]);
      if (!workflowsResponse.ok || !statsResponse.ok) throw new Error("Unable to load workflows from the server.");
      const workflowsData = await workflowsResponse.json();
      const statsData = await statsResponse.json();
      const items = Array.isArray(workflowsData) ? workflowsData : workflowsData.data ?? workflowsData.workflows ?? [];
      setWorkflows(items.map(normaliseWorkflow));
      setStats(statsData.data ?? statsData);
    } catch (loadError) {
      setWorkflows([]);
      setStats(null);
      setError(loadError.message || "Unable to load workflows from the server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadWorkflows(); }, []);

  const visibleWorkflows = useMemo(() => workflows.filter((workflow) => {
    const matchesFilter = filter === "All" || workflow.status === filter;
    const query = search.trim().toLowerCase();
    return matchesFilter && (!query || [workflow.title, workflow.description, workflow.trigger].some((value) => String(value).toLowerCase().includes(query)));
  }), [filter, search, workflows]);

  const handleAction = async (workflow, action) => {
    if (workflow.id === undefined || workflow.id === null) {
      toast.error("This workflow is missing its server id.");
      return;
    }
    const endpoint = action === "run" ? "run" : action === "pause" ? "pause" : "activate";
    const method = action === "run" ? "POST" : "PUT";
    try {
      setBusyId(`${workflow.id}-${action}`);
      const response = await fetch(`${API_BASE_URL}/workflows/${workflow.id}/${endpoint}`, { method, credentials: "include", headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Workflow action was not accepted by the server.");
      toast.success(action === "run" ? "Workflow run started" : action === "pause" ? "Workflow paused" : "Workflow activated", workflow.title);
      await loadWorkflows();
    } catch (actionError) {
      toast.error(actionError.message || "Unable to update workflow.", workflow.title);
    } finally {
      setBusyId(null);
    }
  };

  return <div className="min-h-full pb-8 text-slate-900 dark:text-slate-100">
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="flex items-start gap-3"><div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300"><Workflow size={21} /></div><div><h1 className="text-3xl font-bold tracking-tight">Workflow Management</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Live workflow activity from your backend.</p></div></div><button type="button" onClick={() => navigate("/new-workflow")} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"><Plus size={17} /> New Workflow</button></header>

    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><MetricCard title="Active" value={stats?.active} icon={<Play size={19} />} tone="emerald" /><MetricCard title="Total workflows" value={stats?.total_workflows} icon={<Workflow size={19} />} tone="blue" /><MetricCard title="Paused" value={stats?.paused} icon={<Pause size={19} />} tone="rose" /><MetricCard title="Workflow executions" value={stats?.total_executions} icon={<CheckCircle2 size={19} />} tone="violet" /></section>

    <section className="mb-5 flex flex-col gap-3 border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between"><label className="flex h-10 w-full items-center gap-2 border border-slate-200 bg-slate-50 px-3 text-slate-500 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800 lg:max-w-sm"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search workflows" className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" /></label><div className="flex overflow-x-auto border border-slate-200 dark:border-slate-700">{filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`h-10 shrink-0 px-4 text-sm font-medium transition ${filter === item ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{item}</button>)}</div></section>

    {isLoading && <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><LoaderCircle size={18} className="animate-spin" /> Loading workflows...</div>}
    {error && <div className="border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}
    {!isLoading && !error && <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">{visibleWorkflows.map((workflow) => <WorkflowCard key={workflow.id} workflow={workflow} busyId={busyId} onAction={handleAction} />)}</section>}
    {!isLoading && !error && !visibleWorkflows.length && <div className="border border-dashed border-slate-300 bg-white py-16 text-center dark:border-slate-700 dark:bg-slate-900"><Workflow className="mx-auto mb-3 text-slate-400" size={32} /><p className="font-medium">No workflows found</p><p className="mt-1 text-sm text-slate-500">Your backend does not currently have workflows matching this filter.</p></div>}
  </div>;
}

function MetricCard({ title, value, icon, tone }) { const tones = { emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300", rose: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300", violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" }; return <div className="flex items-center justify-between border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div><p className="text-sm text-slate-500 dark:text-slate-400">{title}</p><p className="mt-2 text-3xl font-bold">{value ?? "-"}</p></div><div className={`flex h-10 w-10 items-center justify-center rounded-lg ${tones[tone]}`}>{icon}</div></div>; }

function WorkflowCard({ workflow, busyId, onAction }) { const [menuOpen, setMenuOpen] = useState(false); const statusStyles = { Active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", Inactive: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300", Failed: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" }; const actionBusy = (action) => busyId === `${workflow.id}-${action}`; return <MotionArticle layout className="border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h2 className="text-base font-semibold">{workflow.title}</h2><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${statusStyles[workflow.status]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{workflow.status}</span></div><p className="mt-2 min-h-10 text-sm leading-5 text-slate-500 dark:text-slate-400">{workflow.description}</p></div><div className="relative shrink-0"><button type="button" aria-label={`Actions for ${workflow.title}`} onClick={() => setMenuOpen((open) => !open)} className="flex h-8 w-8 items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreVertical size={18} /></button>{menuOpen && <div className="absolute right-0 top-9 z-10 w-36 border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800"><ActionMenu label="Run now" icon={<Zap size={14} />} busy={actionBusy("run")} onClick={() => { setMenuOpen(false); onAction(workflow, "run"); }} /><ActionMenu label={workflow.status === "Active" ? "Pause" : "Activate"} icon={workflow.status === "Active" ? <Pause size={14} /> : <Play size={14} />} busy={actionBusy(workflow.status === "Active" ? "pause" : "activate")} onClick={() => { setMenuOpen(false); onAction(workflow, workflow.status === "Active" ? "pause" : "activate"); }} /></div>}</div></div><dl className="mt-5 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800"><DataPoint label="Success rate" value={workflow.successRate === undefined || workflow.successRate === null ? "-" : `${workflow.successRate}%`} /><DataPoint label="Executions" value={workflow.executions} /><DataPoint label="Last run" value={workflow.lastRun} /></dl><div className="mt-4 flex flex-wrap gap-2"><ActionButton icon={<Zap size={15} />} label="Run now" busy={actionBusy("run")} primary onClick={() => onAction(workflow, "run")} /><ActionButton icon={workflow.status === "Active" ? <Pause size={15} /> : <Play size={15} />} label={workflow.status === "Active" ? "Pause" : "Activate"} busy={actionBusy(workflow.status === "Active" ? "pause" : "activate")} onClick={() => onAction(workflow, workflow.status === "Active" ? "pause" : "activate")} /><span className="ml-auto inline-flex items-center gap-1.5 self-center text-xs text-slate-500"><Activity size={14} />{workflow.trigger}</span></div></MotionArticle>; }
function ActionButton({ icon, label, busy, primary = false, onClick }) { return <button type="button" disabled={busy} onClick={onClick} className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-70 ${primary ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"}`}>{busy ? <LoaderCircle size={15} className="animate-spin" /> : icon}{label}</button>; }
function ActionMenu({ icon, label, busy, onClick }) { return <button type="button" disabled={busy} onClick={onClick} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50 disabled:opacity-60 dark:hover:bg-slate-700">{busy ? <LoaderCircle size={14} className="animate-spin" /> : icon}{label}</button>; }
function DataPoint({ label, value }) { return <div className="min-w-0 px-3 py-3 first:pl-0 last:pr-0"><dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt><dd className="mt-1 truncate text-sm font-semibold">{value}</dd></div>; }
