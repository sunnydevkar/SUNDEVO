
"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { API_BASE_URL } from "../../lib/api-config";

type Request = {
  id: number;
  workflow: number;
  workflow_name: string;
  submitted_by: string;
  title: string;
  description: string;
  status: "APPROVED" | "PENDING" | "REJECTED" | "IN_REVIEW";
  reviewed_by: string | null;
  review_comment: string | null;
  submitted_at: string;
  updated_at: string;
};

export default function RequestsPage() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRequests() {
      try {
        const accessToken = localStorage.getItem("access_token");

        if (!accessToken) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          `${API_BASE_URL}/workflows/requests/`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Failed to load requests.");
        }

        const requestList = Array.isArray(data)
          ? data
          : data.results || [];

        setRequests(
  [...requestList].sort(
    (a, b) =>
      new Date(b.submitted_at).getTime() -
      new Date(a.submitted_at).getTime()
  )
);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load requests."
        );
      } finally {
        setLoading(false);
      }
    }

    loadRequests();
  }, []);

  const getDisplayStatus = (status: string) => {
    const statusMap: Record<string, string> = {
      APPROVED: "Approved",
      PENDING: "Pending",
      REJECTED: "Rejected",
      IN_REVIEW: "In Review",
    };

    return statusMap[status] || status;
  };

  const statusStyles: Record<string, string> = {
    APPROVED: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
    PENDING: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    REJECTED: "border-rose-400/20 bg-rose-400/10 text-rose-400",
    IN_REVIEW: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  };

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((request) => request.status === filter);

  const approvedCount = requests.filter(
    (request) => request.status === "APPROVED"
  ).length;

  const pendingCount = requests.filter(
    (request) => request.status === "PENDING"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "REJECTED"
  ).length;

  const statistics = [
    {
      label: "Total Requests",
      value: requests.length,
      accent: "from-blue-500 to-cyan-400",
      glow: "group-hover:shadow-blue-500/10",
    },
    {
      label: "Pending",
      value: pendingCount,
      accent: "from-amber-400 to-orange-400",
      glow: "group-hover:shadow-amber-500/10",
    },
    {
      label: "Approved",
      value: approvedCount,
      accent: "from-emerald-400 to-teal-400",
      glow: "group-hover:shadow-emerald-500/10",
    },
    {
      label: "Rejected",
      value: rejectedCount,
      accent: "from-rose-400 to-pink-400",
      glow: "group-hover:shadow-rose-500/10",
    },
  ];

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[1200px] space-y-7">

        {/* PAGE HEADER */}
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            EMPLOYEE WORKSPACE
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            My Requests
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Track and manage your submitted requests.
          </p>
        </div>

        {/* REQUEST STATISTICS */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.label}
              className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_12px_36px_rgba(37,99,235,0.12)] ${item.glow}`}
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${item.accent}`}
              />

              <p className="text-sm text-slate-400">
                {item.label}
              </p>

              <p className="mt-3 text-3xl font-bold tabular-nums text-white">
                {item.value}
              </p>

              <div
                className={`mt-4 h-1 w-12 rounded-full bg-gradient-to-r ${item.accent}`}
              />
            </div>
          ))}
        </div>

        {/* REQUEST HISTORY */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-6">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Request History
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                View all your submitted requests
              </p>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-2.5 text-sm text-slate-200 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10 sm:w-auto"
            >
              <option value="All">All Requests</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="IN_REVIEW">In Review</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          <div className="mt-6 space-y-3">
            {loading ? (
              <p className="py-12 text-center text-sm text-slate-400">
                Loading your requests...
              </p>
            ) : error ? (
              <p className="rounded-xl border border-rose-400/20 bg-rose-400/10 p-4 text-center text-sm text-rose-300">
                {error}
              </p>
            ) : filteredRequests.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 py-12 text-center">
                <p className="text-sm font-medium text-slate-300">
                  No requests found.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Your requests will appear here.
                </p>
              </div>
            ) : (
              filteredRequests.map((request) => (
                <article
                  key={request.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b1220]/70 p-4 transition-all duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#111c30]/80 hover:shadow-[0_15px_40px_rgba(37,99,235,0.10)] sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-[200px] flex-1">
                      <h4 className="text-sm font-semibold text-white">
                        {request.workflow_name}
                      </h4>

                      <p className="mt-1 text-xs font-medium tracking-wide text-blue-400">
                        SDV-{String(request.id).padStart(4, "0")}
                      </p>

                      <p className="mt-3 text-sm text-slate-300">
                        {request.title}
                      </p>

                      <p className="mt-2 text-xs leading-6 text-slate-500">
                        {request.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-slate-500">
                        {request.submitted_at
                          ? new Date(request.submitted_at).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "Not available"}
                      </span>

                      <span
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                          statusStyles[request.status] ||
                          "border-white/10 bg-white/5 text-slate-400"
                        }`}
                      >
                        {getDisplayStatus(request.status)}
                      </span>
                    </div>
                  </div>

                  {/* MANAGER REVIEW COMMENT */}
                  {request.review_comment && (
                    <div className="mt-5 rounded-xl border border-blue-400/15 bg-blue-500/[0.06] p-4">
                      <p className="text-xs font-semibold text-blue-300">
                        Manager Review Comment
                      </p>

                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {request.review_comment}
                      </p>

                      {request.reviewed_by && (
                        <p className="mt-3 text-xs text-slate-500">
                          Reviewed by: {request.reviewed_by}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
