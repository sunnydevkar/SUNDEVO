
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { API_BASE_URL } from "../../lib/api-config";
import {
  Workflow as WorkflowIcon,
  Plus,
  Search,
  Activity,
  PauseCircle,
  CheckCircle2,
  Clock3,
  Layers3,
  X,
  RefreshCw,
  Trash2,
} from "lucide-react";

type Workflow = {
  id: number;
  name: string;
  description: string;
  created_by: string;
  status: "ACTIVE" | "INACTIVE";
  created_at: string;
  updated_at: string;
};

type WorkflowRequest = {
  id: number;
  workflow: number;
  workflow_name: string;
  submitted_by: string;
  title: string;
  status: string;
};

type UserProfile = {
  username: string;
  email: string;
  role: "EMPLOYEE" | "MANAGER" | "ADMIN";
};

function getErrorMessage(data: unknown, fallback: string): string {
  if (typeof data === "object" && data !== null) {
    if ("detail" in data && typeof data.detail === "string") {
      return data.detail;
    }

    const message = Object.entries(data)
      .map(([field, messages]) => {
        const value = Array.isArray(messages)
          ? messages.join(", ")
          : String(messages);

        return `${field}: ${value}`;
      })
      .join("\n");

    return message || fallback;
  }

  return fallback;
}

function getList<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data;

  if (
    typeof data === "object" &&
    data !== null &&
    "results" in data &&
    Array.isArray(data.results)
  ) {
    return data.results;
  }

  return [];
}

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [requestCounts, setRequestCounts] = useState<Record<number, number>>({});
  const [role, setRole] = useState<UserProfile["role"] | null>(null);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [requestsLoaded, setRequestsLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const isManager = role === "MANAGER" || role === "ADMIN";
  const isAdmin = role === "ADMIN";

  useEffect(() => {
    loadWorkflows();
  }, []);

  async function loadWorkflows() {
    setLoading(true);
    setError("");

    try {
      const accessToken = localStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("Please login again.");
      }

      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };

      const [workflowResponse, profileResponse, requestResponse] =
        await Promise.all([
          fetch(`${API_BASE_URL}/workflows/`, {
            method: "GET",
            headers,
          }),
          fetch(`${API_BASE_URL}/accounts/profile/`, {
            method: "GET",
            headers,
          }),
          fetch(`${API_BASE_URL}/workflows/requests/`, {
            method: "GET",
            headers,
          }),
        ]);

      const workflowData = await workflowResponse.json();

      if (!workflowResponse.ok) {
        throw new Error(
          getErrorMessage(workflowData, "Failed to load workflows.")
        );
      }

      const profileData = await profileResponse.json();

      if (!profileResponse.ok) {
        throw new Error(
          getErrorMessage(profileData, "Failed to load user profile.")
        );
      }

      setWorkflows(getList<Workflow>(workflowData));
      setRole(profileData.role);

      if (requestResponse.ok) {
        const requestData = await requestResponse.json();
        const requests = getList<WorkflowRequest>(requestData);
        const counts: Record<number, number> = {};

        requests.forEach((request) => {
          counts[request.workflow] = (counts[request.workflow] || 0) + 1;
        });

        setRequestCounts(counts);
        setRequestsLoaded(true);
      } else {
        setRequestsLoaded(false);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading workflows."
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredWorkflows = useMemo(() => {
    return workflows.filter((workflow) =>
      `${workflow.name} ${workflow.description}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [workflows, search]);

  const activeCount = workflows.filter(
    (workflow) => workflow.status === "ACTIVE"
  ).length;

  const inactiveCount = workflows.filter(
    (workflow) => workflow.status === "INACTIVE"
  ).length;

  async function createWorkflow(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!newName.trim() || !newDescription.trim()) {
      setActionMessage("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);
      setActionMessage("");

      const accessToken = localStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("Please login again.");
      }

      const response = await fetch(`${API_BASE_URL}/workflows/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          name: newName.trim(),
          description: newDescription.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getErrorMessage(data, "Failed to create workflow.")
        );
      }

      setWorkflows((current) => [...current, data]);
      setNewName("");
      setNewDescription("");
      setShowForm(false);
      setActionMessage("Workflow created successfully.");
    } catch (err) {
      setActionMessage(
        err instanceof Error ? err.message : "Failed to create workflow."
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(workflow: Workflow) {
    const newStatus =
      workflow.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";

    try {
      setUpdatingId(workflow.id);
      setActionMessage("");

      const accessToken = localStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("Please login again.");
      }

      const response = await fetch(
        `${API_BASE_URL}/workflows/${workflow.id}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getErrorMessage(data, "Failed to update workflow.")
        );
      }

      setWorkflows((current) =>
        current.map((item) => (item.id === workflow.id ? data : item))
      );

      setActionMessage("Workflow status updated successfully.");
    } catch (err) {
      setActionMessage(
        err instanceof Error ? err.message : "Failed to update workflow."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  // DELETE WORKFLOW - ADMIN ONLY
  async function deleteWorkflow(workflow: Workflow) {
    if (!isAdmin) {
      setActionMessage("Only admins can delete workflows.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${workflow.name}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(workflow.id);
      setActionMessage("");

      const accessToken = localStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("Please login again.");
      }

      const response = await fetch(
        `${API_BASE_URL}/workflows/${workflow.id}/`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));

        throw new Error(
          getErrorMessage(data, "Failed to delete workflow.")
        );
      }

      setWorkflows((current) =>
        current.filter((item) => item.id !== workflow.id)
      );

      setActionMessage(
        `"${workflow.name}" deleted successfully.`
      );
    } catch (err) {
      setActionMessage(
        err instanceof Error ? err.message : "Failed to delete workflow."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[1200px] space-y-7">

        {/* Page heading */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-blue-400">
              <Layers3 size={15} />
              WORKSPACE MANAGEMENT
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Workflow Management
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Create, organize and manage your business workflows.
            </p>
          </div>

          {isManager && (
            <button
              type="button"
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(37,99,235,0.3)]"
            >
              {showForm ? <X size={17} /> : <Plus size={17} />}
              {showForm ? "Close Form" : "Create Workflow"}
            </button>
          )}
        </section>

        {/* Notifications */}
        {actionMessage && (
          <div className="flex items-start gap-3 rounded-xl border border-blue-400/20 bg-blue-500/[0.08] px-4 py-3 text-sm text-blue-200 whitespace-pre-line">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-400" />
            {actionMessage}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/[0.08] p-4 text-sm text-red-300 whitespace-pre-line">
            {error}
            <button
              onClick={loadWorkflows}
              className="ml-3 inline-flex items-center gap-1 font-semibold underline"
            >
              <RefreshCw size={13} />
              Retry
            </button>
          </div>
        )}

        {/* Create workflow form */}
        {showForm && isManager && (
          <section className="overflow-hidden rounded-2xl border border-blue-400/20 bg-[#101725]/90 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
            <div className="border-b border-white/[0.07] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-2.5">
                  <Plus size={19} className="text-blue-400" />
                </div>
                <div>
                  <h2 className="font-semibold text-white">
                    Create New Workflow
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Add a new workflow to your workspace.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={createWorkflow} className="space-y-5 p-5 sm:p-7">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Workflow Name
                </label>
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Enter workflow name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Description
                </label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe this workflow"
                  rows={4}
                  required
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#080e19] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.05]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Workflow"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Statistics */}
        {!error && (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.07] bg-[#101725]/80 p-5 shadow-lg shadow-black/10">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  {isManager ? "Total Workflows" : "Available Workflows"}
                </p>
                <div className="rounded-xl bg-blue-500/10 p-2.5">
                  <WorkflowIcon size={19} className="text-blue-400" />
                </div>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-white">
                {loading ? "..." : workflows.length}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Workflows in your workspace
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#101725]/80 p-5 shadow-lg shadow-black/10">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">Active Workflows</p>
                <div className="rounded-xl bg-emerald-500/10 p-2.5">
                  <Activity size={19} className="text-emerald-400" />
                </div>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-white">
                {loading ? "..." : activeCount}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Currently available
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#101725]/80 p-5 shadow-lg shadow-black/10">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">Inactive Workflows</p>
                <div className="rounded-xl bg-amber-500/10 p-2.5">
                  <PauseCircle size={19} className="text-amber-400" />
                </div>
              </div>
              <p className="mt-5 text-3xl font-bold tabular-nums text-white">
                {loading ? "..." : inactiveCount}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Currently unavailable
              </p>
            </div>
          </section>
        )}

        {/* Workflow listing */}
        <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101725]/80 shadow-lg shadow-black/10">
          <div className="flex flex-col gap-4 border-b border-white/[0.07] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-white">
                All Workflows
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage your available workflow templates.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search workflows..."
                className="w-full rounded-xl border border-white/10 bg-[#080e19] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />
              <p className="text-sm text-slate-500">
                Loading workflows...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-2">
              {filteredWorkflows.map((workflow) => (
                <article
                  key={workflow.id}
                  className="group rounded-2xl border border-white/[0.07] bg-[#0b1220]/70 p-5 transition duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#111c30]/80 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="shrink-0 rounded-xl border border-blue-400/15 bg-blue-500/10 p-3 transition group-hover:bg-blue-500/15">
                        <WorkflowIcon size={21} className="text-blue-400" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-500">
                          WORKFLOW #{workflow.id}
                        </p>
                        <h3 className="mt-1 break-words text-base font-semibold text-white">
                          {workflow.name}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                        workflow.status === "ACTIVE"
                          ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                          : "border-amber-400/20 bg-amber-400/10 text-amber-300"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          workflow.status === "ACTIVE"
                            ? "bg-emerald-400"
                            : "bg-amber-400"
                        }`}
                      />
                      {workflow.status === "ACTIVE" ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <p className="mt-5 min-h-12 break-words text-sm leading-6 text-slate-400">
                    {workflow.description}
                  </p>

                  <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock3 size={14} className="text-slate-500" />
                      {requestsLoaded
                        ? `${requestCounts[workflow.id] || 0} your requests`
                        : "Request count unavailable"}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      {isManager && (
                        <button
                          type="button"
                          onClick={() => toggleStatus(workflow)}
                          disabled={
                            updatingId === workflow.id ||
                            deletingId === workflow.id
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/[0.07] px-3.5 py-2.5 text-xs font-semibold text-blue-300 transition hover:border-blue-400/40 hover:bg-blue-500/15 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === workflow.id ? (
                            <>
                              <RefreshCw size={14} className="animate-spin" />
                              Updating...
                            </>
                          ) : workflow.status === "ACTIVE" ? (
                            <>
                              <PauseCircle size={14} />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <CheckCircle2 size={14} />
                              Activate
                            </>
                          )}
                        </button>
                      )}

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => deleteWorkflow(workflow)}
                          disabled={
                            deletingId === workflow.id ||
                            updatingId === workflow.id
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-400/20 bg-red-500/[0.07] px-3.5 py-2.5 text-xs font-semibold text-red-300 transition hover:border-red-400/40 hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === workflow.id ? (
                            <>
                              <RefreshCw size={14} className="animate-spin" />
                              Deleting...
                            </>
                          ) : (
                            <>
                              <Trash2 size={14} />
                              Delete
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}

              {filteredWorkflows.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-14 text-center">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
                    <Search size={25} className="text-slate-500" />
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-300">
                    No workflows found
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-slate-500">
                    Try another search term or check your available workflows.
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
