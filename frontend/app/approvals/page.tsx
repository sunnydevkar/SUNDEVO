
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  getManagerInbox,
  reviewWorkflowRequest,
} from "@/lib/api";

type Approval = {
  id: number;
  workflow: number;
  workflow_name: string;
  submitted_by: string;
  title: string;
  description: string;
  status: string;
  reviewed_by: string | null;
  review_comment: string | null;
  submitted_at: string;
  updated_at: string;
};

export default function ApprovalsPage() {
  const router = useRouter();

  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [comments, setComments] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState<number | null>(null);

  useEffect(() => {
    async function loadApprovals() {
      const role = localStorage.getItem("user_role")?.toUpperCase();

      if (role !== "MANAGER" && role !== "ADMIN") {
        router.replace("/dashboard");
        return;
      }

      try {
        const data = await getManagerInbox();

        const approvalList = Array.isArray(data)
          ? data
          : data.results || [];

        setApprovals(approvalList);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load approvals."
        );
      } finally {
        setLoading(false);
      }
    }

    loadApprovals();
  }, [router]);

  function handleCommentChange(id: number, value: string) {
    setComments((current) => ({
      ...current,
      [id]: value,
    }));
  }

  async function handleReview(
    id: number,
    status: "APPROVED" | "REJECTED"
  ) {
    const action = status === "APPROVED" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this request?`
    );

    if (!confirmed) return;

    try {
      setProcessingId(id);
      setError("");

      await reviewWorkflowRequest(
        id,
        status,
        comments[id] || ""
      );

      setApprovals((current) =>
        current.filter((approval) => approval.id !== id)
      );

      setComments((current) => {
        const updated = { ...current };
        delete updated[id];
        return updated;
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to review request."
      );
    } finally {
      setProcessingId(null);
    }
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[1200px] space-y-7">

        {/* PAGE HEADER */}
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            MANAGER WORKSPACE
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Pending Approvals
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Review employee requests and provide feedback.
          </p>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_12px_36px_rgba(37,99,235,0.12)]">
            <p className="text-sm text-slate-400">
              Awaiting review
            </p>

            <p className="mt-3 text-3xl font-bold tabular-nums text-white">
              {approvals.length}
            </p>

            <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_12px_36px_rgba(37,99,235,0.12)]">
            <p className="text-sm text-slate-400">
              Review status
            </p>

            <p
              className={`mt-3 text-xl font-bold ${
                approvals.length > 0
                  ? "text-amber-300"
                  : "text-emerald-400"
              }`}
            >
              {approvals.length > 0
                ? "Action required"
                : "All caught up"}
            </p>

            <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
          </div>

        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="rounded-xl border border-rose-400/20 bg-rose-400/10 p-4 text-sm text-rose-300">
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-10 text-center text-sm text-slate-400">
            Loading pending approvals...
          </div>
        ) : approvals.length === 0 ? (

          /* EMPTY STATE */
          <div className="rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-10 text-center shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-2xl text-emerald-400">
              ✓
            </div>

            <h3 className="mt-5 text-lg font-semibold text-white">
              All caught up!
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              There are no pending requests to review.
            </p>
          </div>

        ) : (

          /* APPROVAL REQUESTS */
          <section className="space-y-4">

            {approvals.map((approval) => (

              <article
                key={approval.id}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-[0_15px_40px_rgba(37,99,235,0.10)] sm:p-6"
              >

                {/* REQUEST HEADER */}
                <div className="flex flex-wrap items-start justify-between gap-3">

                  <div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {approval.workflow_name}
                    </h3>

                    <p className="mt-1 text-xs font-medium tracking-wide text-blue-400">
                      Request #{approval.id}
                    </p>
                  </div>

                  <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
                    {approval.status}
                  </span>

                </div>

                {/* REQUEST DETAILS */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-y border-white/[0.07] py-4 sm:grid-cols-2">

                  <div>
                    <p className="text-xs text-slate-500">
                      Employee
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-200">
                      {approval.submitted_by}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Submitted date
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-200">
                      {approval.submitted_at
                        ? new Date(
                            approval.submitted_at
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "Not available"}
                    </p>
                  </div>

                </div>

                {/* REQUEST DESCRIPTION */}
                <h4 className="mt-5 text-sm font-semibold text-white">
                  {approval.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {approval.description}
                </p>

                {/* REVIEW COMMENT */}
                <div className="mt-6">

                  <label
                    htmlFor={`comment-${approval.id}`}
                    className="mb-2 block text-sm font-semibold text-slate-200"
                  >
                    Manager Review Comment
                  </label>

                  <textarea
                    id={`comment-${approval.id}`}
                    value={comments[approval.id] || ""}
                    onChange={(e) =>
                      handleCommentChange(
                        approval.id,
                        e.target.value
                      )
                    }
                    placeholder="Write your approval comment or rejection reason..."
                    rows={3}
                    disabled={processingId !== null}
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-slate-200 outline-none transition placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10 disabled:opacity-50"
                  />

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Optional: This comment will be included in the employee&apos;s email notification.
                  </p>

                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    disabled={processingId !== null}
                    onClick={() =>
                      handleReview(approval.id, "REJECTED")
                    }
                    className="rounded-xl border border-rose-400/30 bg-rose-400/[0.06] px-5 py-3 text-sm font-semibold text-rose-400 transition-all duration-200 active:scale-[0.97] active:bg-rose-400/20 hover:border-rose-400/60 hover:bg-rose-400/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processingId === approval.id
                      ? "Processing..."
                      : "Reject"}
                  </button>

                  <button
                    type="button"
                    disabled={processingId !== null}
                    onClick={() =>
                      handleReview(approval.id, "APPROVED")
                    }
                    className="rounded-xl border border-emerald-400/20 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-300 shadow-[0_4px_20px_rgba(16,185,129,0.08)] transition-all duration-200 active:scale-[0.97] active:bg-emerald-500/25 hover:border-emerald-400/40 hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {processingId === approval.id
                      ? "Processing..."
                      : "Approve"}
                  </button>

                </div>

              </article>

            ))}

          </section>

        )}

      </div>
    </DashboardLayout>
  );
}
