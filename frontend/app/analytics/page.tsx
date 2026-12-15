
"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { API_BASE_URL } from "../../lib/api-config";

type MonthlyItem = {
  month: string;
  requests: number;
};

type WorkflowItem = {
  name: string;
  requests: number;
};

type EmployeeStatisticsItem = {
  submitted_by__username: string;
  submitted_by__first_name: string;
  submitted_by__last_name: string;
  total_requests: number;
  pending_requests: number;
  approved_requests: number;
  rejected_requests: number;
};

type AnalyticsData = {
  role: string;
  active_workflows: number;
  total_requests: number;
  pending_requests: number;
  approved_requests: number;
  rejected_requests: number;
  in_review_requests: number;
  approval_rate: number;
  monthly_data: MonthlyItem[];
  workflow_data: WorkflowItem[];
  employee_statistics: EmployeeStatisticsItem[];
};

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const accessToken = localStorage.getItem("access_token");

        if (!accessToken) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          `${API_BASE_URL}/workflows/analytics/`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Failed to load analytics.");
        }

        setAnalytics(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />
            <p className="mt-4 text-sm font-medium text-slate-400">
              Loading analytics...
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !analytics) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-[1200px] rounded-2xl border border-rose-400/20 bg-[#111827]/80 p-5">
          <p className="font-semibold text-rose-400">
            Unable to load analytics
          </p>
          <p className="mt-2 text-sm text-slate-400">
            {error || "Analytics data is unavailable."}
          </p>
        </div>
      </DashboardLayout>
    );
  }

  const statusData = [
    {
      label: "Approved",
      value: analytics.approved_requests,
      color: "bg-emerald-400",
      text: "text-emerald-400",
    },
    {
      label: "Pending",
      value: analytics.pending_requests,
      color: "bg-amber-400",
      text: "text-amber-300",
    },
    {
      label: "In Review",
      value: analytics.in_review_requests,
      color: "bg-blue-400",
      text: "text-blue-300",
    },
    {
      label: "Rejected",
      value: analytics.rejected_requests,
      color: "bg-rose-400",
      text: "text-rose-400",
    },
  ];

  const monthlyData = analytics.monthly_data || [];
  const workflowData = analytics.workflow_data || [];
  const employeeStatistics = analytics.employee_statistics || [];

  const maxRequests = Math.max(
    1,
    ...monthlyData.map((item) => item.requests)
  );

  const maxWorkflowRequests = Math.max(
    1,
    ...workflowData.map((item) => item.requests)
  );

  const summaryCards = [
    {
      label: "Total Requests",
      value: analytics.total_requests,
      description: "All submitted requests",
      gradient: "from-blue-500 to-cyan-400",
    },
    {
      label: "Approval Rate",
      value: `${analytics.approval_rate}%`,
      description: "Based on total requests",
      gradient: "from-emerald-400 to-teal-400",
    },
    {
      label: "Pending Requests",
      value: analytics.pending_requests,
      description: "Awaiting review",
      gradient: "from-amber-400 to-orange-400",
    },
    {
      label: "Active Workflows",
      value: analytics.active_workflows,
      description: "Currently operational",
      gradient: "from-violet-400 to-blue-500",
    },
  ];

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[1200px] space-y-7">

        {/* PAGE HEADER */}
        <section>
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            PERFORMANCE INSIGHTS
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Analytics Overview
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Monitor workflow activity and approval performance.
          </p>
        </section>

        {/* ANALYTICS SUMMARY */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((item) => (
            <div
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 active:scale-[0.98] active:border-blue-400/40 active:shadow-[0_0_28px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_12px_36px_rgba(37,99,235,0.12)]"
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${item.gradient}`}
              />

              <p className="text-sm text-slate-400">
                {item.label}
              </p>

              <p className="mt-3 text-3xl font-bold tabular-nums text-white">
                {item.value}
              </p>

              <p className="mt-3 text-xs font-medium text-slate-500">
                {item.description}
              </p>

              <div
                className={`mt-4 h-1 w-12 rounded-full bg-gradient-to-r ${item.gradient}`}
              />
            </div>
          ))}
        </section>

        {/* MONTHLY AND STATUS ANALYTICS */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">

          {/* MONTHLY REQUESTS */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-6">

            <h3 className="text-base font-bold text-white">
              Monthly Requests
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              Actual request activity over the last six months
            </p>

            <div className="mt-8 flex h-64 items-end justify-around gap-3 border-b border-l border-white/10 px-3 pb-2 pt-4">

              {monthlyData.map((item, index) => (
                <div
                  key={`${item.month}-${index}`}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-semibold tabular-nums text-slate-300">
                    {item.requests}
                  </span>

                  <div
                    className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-blue-700 to-cyan-400 shadow-[0_0_18px_rgba(59,130,246,0.16)] transition-all duration-500 hover:brightness-125"
                    style={{
                      height: `${(item.requests / maxRequests) * 75}%`,
                    }}
                  />

                  <span className="max-w-full truncate text-xs text-slate-500">
                    {item.month}
                  </span>
                </div>
              ))}

              {monthlyData.length === 0 && (
                <p className="mb-20 text-sm text-slate-500">
                  No monthly data available.
                </p>
              )}

            </div>
          </div>

          {/* REQUEST DISTRIBUTION */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-6">

            <h3 className="text-base font-bold text-white">
              Request Distribution
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              Breakdown by request status
            </p>

            <div className="mt-8 space-y-6">
              {statusData.map((item) => {
                const percent =
                  analytics.total_requests > 0
                    ? (item.value / analytics.total_requests) * 100
                    : 0;

                return (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-sm text-slate-300">
                        {item.label}
                      </span>

                      <span className={`text-sm font-semibold tabular-nums ${item.text}`}>
                        {item.value} ({percent.toFixed(1)}%)
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className={`h-full rounded-full ${item.color} transition-all duration-700`}
                        style={{
                          width: `${percent}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl border border-white/[0.06] bg-[#0b1220]/80 p-4">
              <p className="text-xs text-slate-500">
                Total requests
              </p>

              <p className="mt-1 text-2xl font-bold tabular-nums text-white">
                {analytics.total_requests}
              </p>
            </div>

          </div>
        </section>

        {/* WORKFLOW PERFORMANCE */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-6">

          <h3 className="text-base font-bold text-white">
            Workflow Performance
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Actual requests handled by individual workflows
          </p>

          <div className="mt-7 space-y-6">
            {workflowData.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium text-slate-300">
                    {item.name || "Unnamed Workflow"}
                  </span>

                  <span className="text-sm font-semibold tabular-nums text-white">
                    {item.requests} requests
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_14px_rgba(59,130,246,0.18)] transition-all duration-700"
                    style={{
                      width: `${(item.requests / maxWorkflowRequests) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}

            {workflowData.length === 0 && (
              <p className="text-sm text-slate-500">
                No workflow request data available.
              </p>
            )}
          </div>
          </section>

        {/* EMPLOYEE PERFORMANCE */}
        {(analytics.role === "MANAGER" || analytics.role === "ADMIN") && (
         <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]/80 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  Employee Performance
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Request activity and approval performance by employee
                </p>
              </div>

              <span className="rounded-lg border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-300">
                {employeeStatistics.length} Employees
              </span>
            </div>

            {employeeStatistics.length > 0 ? (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-xs text-slate-500">
                      <th className="px-4 py-4 font-semibold">Employee</th>
                      <th className="px-4 py-4 text-center font-semibold">Total</th>
                      <th className="px-4 py-4 text-center font-semibold">Approved</th>
                      <th className="px-4 py-4 text-center font-semibold">Rejected</th>
                      <th className="px-4 py-4 text-center font-semibold">Pending</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employeeStatistics.map((employee) => {
                      const fullName = [
                        employee.submitted_by__first_name,
                        employee.submitted_by__last_name,
                      ].filter(Boolean).join(" ");

                      return (
                        <tr
                          key={employee.submitted_by__username}
                          className="border-b border-white/[0.05] transition-colors hover:bg-white/[0.025]"
                        >
                          <td className="px-4 py-4">
                            <p className="text-sm font-semibold text-white">
                              {fullName || employee.submitted_by__username}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              @{employee.submitted_by__username}
                            </p>
                          </td>

                          <td className="px-4 py-4 text-center font-semibold tabular-nums text-white">
                            {employee.total_requests}
                          </td>

                          <td className="px-4 py-4 text-center font-semibold tabular-nums text-emerald-400">
                            {employee.approved_requests}
                          </td>

                          <td className="px-4 py-4 text-center font-semibold tabular-nums text-rose-400">
                            {employee.rejected_requests}
                          </td>

                          <td className="px-4 py-4 text-center font-semibold tabular-nums text-amber-300">
                            {employee.pending_requests}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-6 rounded-xl border border-white/[0.06] bg-[#0b1220]/80 p-5 text-center text-sm text-slate-500">
                No employee performance data available.
              </p>
            )}
          </section>

        )}

        {/* DATA SOURCE */}
        <p className="text-center text-xs text-slate-500">
          Analytics data is retrieved from your SUNDEVO database.
        </p>

      </div>
    </DashboardLayout>
  );
}
