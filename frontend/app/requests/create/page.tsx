
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  getWorkflows,
  createWorkflowRequest,
} from "@/lib/api";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Workflow as WorkflowIcon,
  FileText,
  ClipboardList,
  ArrowLeft,
  Send,
} from "lucide-react";

type Workflow = {
  id: number;
  name: string;
  description: string;
  status: string;
};

export default function CreateRequestPage() {
  const router = useRouter();

  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [workflow, setWorkflow] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadWorkflows() {
      try {
        const data = await getWorkflows();

        const workflowList = Array.isArray(data)
          ? data
          : data.results || [];

        const activeWorkflows = workflowList.filter(
          (item: Workflow) => item.status === "ACTIVE"
        );

        setWorkflows(activeWorkflows);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load workflows."
        );
      } finally {
        setLoading(false);
      }
    }

    loadWorkflows();
  }, []);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setError("");

    if (!workflow) {
      setError("Please select a workflow.");
      return;
    }

    try {
      setSubmitting(true);

      await createWorkflowRequest({
        workflow: Number(workflow),
        title,
        description,
      });

      alert("Request submitted successfully!");

      router.push("/requests");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Request submission failed."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-50";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-300";

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-[900px] space-y-6">

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            EMPLOYEE WORKSPACE
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Create New Request
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Submit a new request for manager approval.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1220]/80 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition duration-300 hover:border-blue-400/20 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-[75px]" />

          <div className="relative">

            {/* Card Heading */}
            <div className="mb-7 flex items-center gap-3 border-b border-white/[0.07] pb-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
                <ClipboardList className="h-6 w-6 text-blue-400" />
              </div>

              <div>
                <h3 className="text-base font-bold text-white">
                  Request Details
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Provide the information below.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  {error}
                </div>
              )}

              {/* Workflow */}
              <div>
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <WorkflowIcon className="h-4 w-4 text-blue-400" />
                    Select Workflow
                  </span>
                </label>

                <select
                  value={workflow}
                  onChange={(e) => setWorkflow(e.target.value)}
                  required
                  disabled={loading || workflows.length === 0}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">
                    {loading
                      ? "Loading workflows..."
                      : workflows.length === 0
                        ? "No active workflows available"
                        : "Select a workflow"}
                  </option>

                  {workflows.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                      className="bg-[#101725] text-white"
                    >
                      {item.name}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-slate-500">
                  Choose the active workflow related to your request.
                </p>
              </div>

              {/* Request Title */}
              <div>
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-blue-400" />
                    Request Title
                  </span>
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter request title"
                  required
                  className={inputClass}
                />
              </div>

              {/* Description */}
              <div>
                <label className={labelClass}>
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain why you need this request..."
                  required
                  rows={5}
                  className={`${inputClass} min-h-[140px] resize-y leading-6`}
                />

                <p className="mt-2 text-xs text-slate-500">
                  Provide sufficient details to help your manager review the request.
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => router.push("/dashboard")}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.98]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting || loading || workflows.length === 0}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_15px_35px_rgba(37,99,235,0.3)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  {submitting ? "Submitting..." : "Submit Request"}
                </button>

              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
