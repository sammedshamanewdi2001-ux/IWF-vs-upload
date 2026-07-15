import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Clock, LoaderCircle, MoreVertical, Paperclip, Plus, Search, Send, Trash2, X } from "lucide-react";
import toast from "../../utils/toast";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:8000";
const fieldClassName = "w-full border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800";
const columns = [
  { key: "active", title: "Active", endpoint: "pending", icon: AlertCircle, color: "text-emerald-500", bg: "bg-emerald-500" },
  { key: "inProgress", title: "In Progress", endpoint: "inprogress", icon: Clock, color: "text-violet-500", bg: "bg-violet-500" },
  { key: "completed", title: "Completed", endpoint: "completed", icon: CheckCircle2, color: "text-sky-500", bg: "bg-sky-500" },
];

function toArray(payload) {
  if (Array.isArray(payload)) return payload;
  return payload?.data ?? payload?.tickets ?? payload?.departments ?? payload?.projects ?? payload?.items ?? [];
}

function getStatusKey(status) {
  const value = String(status || "pending").toLowerCase().replace(/[\s_-]/g, "");
  if (["completed", "complete", "resolved", "closed", "done"].includes(value)) return "completed";
  if (["inprogress", "progress", "working"].includes(value)) return "inProgress";
  return "active";
}

function normaliseTicket(ticket) {
  return {
    id: ticket.id ?? ticket.ticket_id,
    title: ticket.issue_title ?? ticket.title ?? "Untitled ticket",
    department: ticket.department ?? "Unassigned department",
    project: ticket.project ?? ticket.product ?? "No project",
    priority: ticket.priority ?? "Not set",
    description: ticket.description ?? "No description provided.",
    createdAt: ticket.created_at ?? ticket.created_date ?? ticket.updated_at,
    attachment: ticket.screenshot ?? ticket.attachment ?? null,
    status: getStatusKey(ticket.status),
  };
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
}

export default function TicketManagement() {
  const [ticketGroups, setTicketGroups] = useState({ active: [], inProgress: [], completed: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [busy, setBusy] = useState("");

  const loadTickets = async () => {
    try {
      setIsLoading(true);
      setError("");
      const response = await fetch(`${API_BASE_URL}/tickets/`, { credentials: "include", headers: { Accept: "application/json" } });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.detail || `Unable to load tickets (status ${response.status}).`);
      }
      const tickets = toArray(await response.json()).map(normaliseTicket);
      setTicketGroups({
        active: tickets.filter((ticket) => ticket.status === "active"),
        inProgress: tickets.filter((ticket) => ticket.status === "inProgress"),
        completed: tickets.filter((ticket) => ticket.status === "completed"),
      });
    } catch (loadError) {
      setTicketGroups({ active: [], inProgress: [], completed: [] });
      setError(loadError.message || "Unable to load tickets from the server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadTickets(); }, []);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return ticketGroups;
    return Object.fromEntries(Object.entries(ticketGroups).map(([status, tickets]) => [status, tickets.filter((ticket) => [ticket.title, ticket.department, ticket.project, String(ticket.id)].some((value) => value.toLowerCase().includes(query)))]));
  }, [search, ticketGroups]);

  const totalTickets = Object.values(ticketGroups).reduce((total, tickets) => total + tickets.length, 0);

  const updateStatus = async (ticket, nextStatus) => {
    try {
      setBusy(`status-${ticket.id}`);
      const statusMap = { pending: "Pending", active: "Pending", inprogress: "InProgress", completed: "Completed" };
      const backendStatus = statusMap[String(nextStatus).toLowerCase()] || nextStatus;
      const response = await fetch(`${API_BASE_URL}/tickets/${ticket.id}?status=${encodeURIComponent(backendStatus)}`, { method: "PUT", credentials: "include", headers: { Accept: "application/json" } });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.detail || "The server could not update this ticket status.");
      }
      toast.success("Ticket status updated", ticket.title);
      await loadTickets();
      window.dispatchEvent(new Event("dashboard:refresh"));
    } catch (updateError) {
      toast.error(updateError.message || "Unable to update ticket status.", ticket.title);
    } finally { setBusy(""); }
  };

  const deleteTicket = async (ticket) => {
    if (!window.confirm(`Delete ticket "${ticket.title}"?`)) return;
    try {
      setBusy(`delete-${ticket.id}`);
      const response = await fetch(`${API_BASE_URL}/tickets/${ticket.id}`, { method: "DELETE", credentials: "include", headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("The server could not delete this ticket.");
      toast.success("Ticket deleted", ticket.title);
      await loadTickets();
      window.dispatchEvent(new Event("dashboard:refresh"));
    } catch (deleteError) {
      toast.error(deleteError.message || "Unable to delete ticket.", ticket.title);
    } finally { setBusy(""); }
  };

  return <div className="min-h-full pb-8 text-slate-900 dark:text-slate-100">
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><h1 className="text-3xl font-bold tracking-tight">Ticket Management</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Live tickets and status changes from your backend.</p></div><button type="button" onClick={() => setNewTicketOpen(true)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700"><Plus size={17} /> New Ticket</button></header>
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><MetricCard title="Total Tickets" value={isLoading ? "-" : totalTickets} icon={<AlertCircle size={19} />} tone="blue" /><MetricCard title="Active" value={isLoading ? "-" : ticketGroups.active.length} icon={<AlertCircle size={19} />} tone="emerald" /><MetricCard title="In Progress" value={isLoading ? "-" : ticketGroups.inProgress.length} icon={<Clock size={19} />} tone="violet" /><MetricCard title="Completed" value={isLoading ? "-" : ticketGroups.completed.length} icon={<CheckCircle2 size={19} />} tone="sky" /></section>
    <label className="mb-5 flex h-10 max-w-md items-center gap-2 border border-slate-200 bg-white px-3 text-slate-500 shadow-sm focus-within:border-blue-500 dark:border-slate-800 dark:bg-slate-900"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title, project, department, or ID" className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" /></label>
    {isLoading && <div className="flex items-center justify-center gap-2 py-20 text-sm text-slate-500"><LoaderCircle size={18} className="animate-spin" /> Loading tickets...</div>}
    {error && <div className="border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">{error}</div>}
    {!isLoading && !error && <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">{columns.map((column) => <TicketColumn key={column.key} column={column} tickets={filteredGroups[column.key]} busy={busy} onStatusChange={updateStatus} onDelete={deleteTicket} />)}</section>}
    {newTicketOpen && <NewTicketModal onClose={() => setNewTicketOpen(false)} onCreated={async () => { setNewTicketOpen(false); await loadTickets(); window.dispatchEvent(new Event("dashboard:refresh")); }} />}
  </div>;
}

function TicketColumn({ column, tickets, busy, onStatusChange, onDelete }) { const Icon = column.icon; return <section className="border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/20"><header className="mb-3 flex items-center gap-2 px-1"><Icon size={17} className={column.color} /><h2 className="font-semibold">{column.title}</h2><span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-300">{tickets.length}</span></header><div className="space-y-3">{tickets.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} busy={busy} onStatusChange={onStatusChange} onDelete={onDelete} />)}{!tickets.length && <div className="border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">No tickets</div>}</div></section>; }

function TicketCard({ ticket, busy, onStatusChange, onDelete }) { const [open, setOpen] = useState(false); const busyStatus = busy === `status-${ticket.id}`; const busyDelete = busy === `delete-${ticket.id}`; const priority = String(ticket.priority).toLowerCase(); const priorityStyle = ["high", "critical"].includes(priority) ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" : priority === "medium" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"; return <article className="relative border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-start gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">{ticket.project.charAt(0).toUpperCase()}</div><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold">{ticket.title}</h3><p className="mt-0.5 truncate text-xs text-slate-500">{ticket.project}</p></div><button type="button" aria-label={`Actions for ${ticket.title}`} onClick={() => setOpen((value) => !value)} className="flex h-7 w-7 items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreVertical size={17} /></button></div>{open && <div className="absolute right-3 top-11 z-10 w-40 border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800"><StatusAction label="Move to Active" busy={busyStatus} onClick={() => { setOpen(false); onStatusChange(ticket, "pending"); }} /><StatusAction label="Move to In Progress" busy={busyStatus} onClick={() => { setOpen(false); onStatusChange(ticket, "inprogress"); }} /><StatusAction label="Mark Completed" busy={busyStatus} onClick={() => { setOpen(false); onStatusChange(ticket, "completed"); }} /><button type="button" disabled={busyDelete} onClick={() => { setOpen(false); onDelete(ticket); }} className="flex w-full items-center gap-2 border-t border-slate-100 px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 disabled:opacity-60 dark:border-slate-700 dark:text-rose-400 dark:hover:bg-rose-500/10">{busyDelete ? <LoaderCircle size={14} className="animate-spin" /> : <Trash2 size={14} />}Delete</button></div>}<p className="mt-3 line-clamp-3 text-sm leading-5 text-slate-600 dark:text-slate-300">{ticket.description}</p><div className="mt-4 flex items-center justify-between gap-2"><span className={`rounded-full px-2 py-1 text-xs font-medium ${priorityStyle}`}>{ticket.priority}</span><span className="text-xs text-slate-500">#{ticket.id}</span></div><div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><span>{ticket.department}</span><span className="inline-flex items-center gap-1">{ticket.attachment && <AttachmentButton ticket={ticket} />}{formatDate(ticket.createdAt)}</span></div></article>; }
function StatusAction({ label, busy, onClick }) { return <button type="button" disabled={busy} onClick={onClick} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50 disabled:opacity-60 dark:hover:bg-slate-700">{busy && <LoaderCircle size={14} className="animate-spin" />}{label}</button>; }
function AttachmentButton({ ticket }) {
  const [isOpening, setIsOpening] = useState(false);
  const [preview, setPreview] = useState(null);

  const closePreview = () => {
    if (preview?.url) URL.revokeObjectURL(preview.url);
    setPreview(null);
  };

  const openAttachment = async () => {
    try {
      setIsOpening(true);
      const response = await fetch(`${API_BASE_URL}/tickets/${ticket.id}/download`, { credentials: "include" });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.detail || "Unable to open this attachment.");
      }
      const attachment = await response.blob();
      if (!attachment.size) throw new Error("This attachment is empty and cannot be displayed.");
      const fileUrl = URL.createObjectURL(attachment);
      setPreview({ url: fileUrl, type: attachment.type, name: ticket.attachment });
    } catch (attachmentError) {
      toast.error("Attachment could not be opened", attachmentError.message);
    } finally {
      setIsOpening(false);
    }
  };

  return <>
    <button type="button" onClick={openAttachment} disabled={isOpening} aria-label={`Open attachment for ${ticket.title}`} title="Open attachment" className="inline-flex items-center text-blue-600 hover:text-blue-700 disabled:opacity-60 dark:text-blue-400">{isOpening ? <LoaderCircle size={13} className="animate-spin" /> : <Paperclip size={13} />}</button>
    {preview && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4" role="dialog" aria-modal="true" aria-label={`Attachment for ${ticket.title}`} onClick={closePreview}>
      <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700">
          <p className="truncate text-sm font-medium">{ticket.title} attachment</p>
          <button type="button" onClick={closePreview} aria-label="Close attachment preview" className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-100 dark:hover:bg-slate-800"><X size={18} /></button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-slate-950">
          {preview.type === "application/pdf" ? <iframe src={preview.url} title={`${ticket.title} attachment`} className="h-[75vh] w-full bg-white" /> : <img src={preview.url} alt={`${ticket.title} attachment`} className="max-h-[75vh] max-w-full object-contain" />}
        </div>
      </div>
    </div>}
  </>;
}
function MetricCard({ title, value, icon, tone }) { const tones = { blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300", emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300", sky: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300" }; return <div className="flex items-center justify-between border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div><p className="text-sm text-slate-500 dark:text-slate-400">{title}</p><p className="mt-2 text-3xl font-bold">{value}</p></div><div className={`flex h-10 w-10 items-center justify-center rounded-lg ${tones[tone]}`}>{icon}</div></div>; }

function NewTicketModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ department: "", project: "", priority: "", issue_title: "", description: "" });
  const [departments, setDepartments] = useState([]);
  const [screenshot, setScreenshot] = useState(null);
  const [isLoadingDepartments, setIsLoadingDepartments] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/departments`, { credentials: "include", headers: { Accept: "application/json" } })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Unable to load departments.")))
      .then((payload) => { if (active) setDepartments(toArray(payload)); })
      .catch((loadError) => { if (active) toast.error(loadError.message || "Unable to load departments."); })
      .finally(() => { if (active) setIsLoadingDepartments(false); });
    return () => { active = false; };
  }, []);

  const handleDepartmentChange = (event) => {
    const departmentId = event.target.value;
    const department = departments.find((item) => String(item.id ?? item.department_id) === departmentId);
    setForm((current) => ({ ...current, department: department?.department_name ?? department?.name ?? "", project: "" }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (Object.values(form).some((value) => !value.trim())) { toast.error("Complete every required ticket field."); return; }
    try {
      setIsSubmitting(true);
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      if (screenshot) payload.append("screenshot", screenshot);
      const response = await fetch(`${API_BASE_URL}/tickets/`, { method: "POST", credentials: "include", body: payload });
      if (!response.ok) { const data = await response.json().catch(() => null); throw new Error(data?.detail || "The server could not create this ticket."); }
      toast.success("Ticket created", form.issue_title);
      await onCreated();
    } catch (submitError) {
      toast.error(submitError.message || "Unable to create ticket.");
    } finally { setIsSubmitting(false); }
  };

  const selectedDepartment = departments.find((item) => (item.department_name ?? item.name) === form.department);
  const selectedDepartmentId = selectedDepartment?.id ?? selectedDepartment?.department_id ?? "";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4">
      <form onSubmit={submit} className="w-full max-w-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">New Ticket</h2>
            <p className="mt-1 text-sm text-slate-500">Create a new ticket by selecting a type.</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="flex h-8 w-8 items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><X size={18} /></button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Select Type">
            <select required value={selectedDepartmentId} onChange={handleDepartmentChange} disabled={isLoadingDepartments} className={`${fieldClassName} disabled:cursor-not-allowed disabled:opacity-60`}>
              <option value="">Select Type</option>
              {departments.map((department) => <option key={department.id ?? department.department_id} value={department.id ?? department.department_id}>{department.department_name ?? department.name}</option>)}
            </select>
          </Field>
          <Field label="Project">
            <input required value={form.project} onChange={update("project")} placeholder="Enter project name" className={fieldClassName} />
          </Field>
          <Field label="Priority">
            <div className="relative">
              <select required value={form.priority} onChange={update("priority")} className={`${fieldClassName} appearance-none`}>
                <option value="">Select priority</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-2.5 text-slate-400" size={17} />
            </div>
          </Field>
          <Field label="Issue title">
            <input required value={form.issue_title} onChange={update("issue_title")} className={fieldClassName} />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Description">
            <textarea required rows="4" value={form.description} onChange={update("description")} className={`${fieldClassName} resize-none`} />
          </Field>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium">
            Screenshot <span className="font-normal text-slate-500">(optional)</span>
            <input type="file" accept="image/*,.pdf" onChange={(event) => setScreenshot(event.target.files?.[0] || null)} className="mt-1.5 block w-full text-sm text-slate-500 file:mr-3 file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-blue-700 dark:file:bg-blue-500/15 dark:file:text-blue-300" />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="h-9 rounded-md border border-slate-300 px-3 text-sm font-medium dark:border-slate-700">Cancel</button>
          <button disabled={isSubmitting || isLoadingDepartments || !departments.length} className="inline-flex h-9 items-center gap-2 rounded-md bg-blue-600 px-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60">
            {isSubmitting ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
            Create Ticket
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return <label className="block text-sm font-medium">{label}<span className="mt-1.5 block">{children}</span></label>;
}
