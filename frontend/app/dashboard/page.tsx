
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Clock3,
  CheckCircle2,
  Workflow,
  ArrowRight,
  Plus,
  Activity,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { API_BASE_URL } from "@/lib/api-config";

interface AnalyticsData {
  role: string;
  active_workflows: number;
  total_requests: number;
  pending_requests: number;
  approved_requests: number;
  rejected_requests: number;
  in_review_requests: number;
}

interface WorkflowRequest {
  id: number;
  workflow_name: string;
  submitted_by: string;
  title: string;
  status: string;
  submitted_at: string;
}

type BadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

// INDIAN TIME AND GREETING

function getIndianGreeting(): string {
  const hour = Number(
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(new Date())
  );

  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";

  return "Good evening";
}

// INDIAN DATE

function getIndianDate(): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

// DATE FORMATTER

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// BADGE VARIANT

function getBadgeVariant(status: string): BadgeVariant {
  switch (status?.toUpperCase()) {
    case "APPROVED":
      return "success";
    case "REJECTED":
      return "danger";
    case "PENDING":
      return "warning";
    case "IN_REVIEW":
      return "info";
    default:
      return "neutral";
  }
}

// DASHBOARD PAGE

export default function DashboardPage() {
  const [analytics, setAnalytics] =
    useState<AnalyticsData | null>(null);

  const [requests, setRequests] =
    useState<WorkflowRequest[]>([]);

  const [greeting, setGreeting] =
    useState("Good evening");

  const [currentDate, setCurrentDate] =
    useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // UPDATE INDIAN TIME EVERY MINUTE

  useEffect(() => {
    const updateIndianTime = () => {
      setGreeting(getIndianGreeting());
      setCurrentDate(getIndianDate());
    };

    updateIndianTime();

    const interval = setInterval(updateIndianTime, 60000);

    return () => clearInterval(interval);
  }, []);

  // FETCH DASHBOARD DATA

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("access_token");

        if (!token) {
          throw new Error(
            "Authentication token not found. Please login again."
          );
        }

        const headers = {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        };

        const analyticsResponse = await fetch(
          `${API_BASE_URL}/workflows/analytics/`,
          { headers }
        );

        if (!analyticsResponse.ok) {
          throw new Error(
            "Unable to fetch dashboard analytics."
          );
        }

        const analyticsData: AnalyticsData =
          await analyticsResponse.json();

        setAnalytics(analyticsData);

        const requestsUrl =
          analyticsData.role === "EMPLOYEE"
            ? `${API_BASE_URL}/workflows/requests/`
            : `${API_BASE_URL}/workflows/manager/inbox/`;

        const requestsResponse = await fetch(requestsUrl, {
          headers,
        });

        if (!requestsResponse.ok) {
          throw new Error(
            "Unable to fetch recent requests."
          );
        }

        const requestsData = await requestsResponse.json();

        setRequests(
          Array.isArray(requestsData)
            ? requestsData
            : requestsData.results || []
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading dashboard."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  // ANALYTICS VALUES

  const totalRequests = analytics?.total_requests ?? 0;
  const pendingRequests = analytics?.pending_requests ?? 0;
  const approvedRequests = analytics?.approved_requests ?? 0;
  const rejectedRequests = analytics?.rejected_requests ?? 0;
  const inReviewRequests = analytics?.in_review_requests ?? 0;
  const activeWorkflows = analytics?.active_workflows ?? 0;

  const isEmployee = analytics?.role === "EMPLOYEE";

  // REQUEST DISTRIBUTION

  const distribution = [
    {
      label: "Approved",
      value: approvedRequests,
      color: "bg-emerald-400",
      textColor: "text-emerald-300",
      dotColor: "bg-emerald-400",
    },
    {
      label: "Pending",
      value: pendingRequests,
      color: "bg-amber-400",
      textColor: "text-amber-300",
      dotColor: "bg-amber-400",
    },
    {
      label: "In Review",
      value: inReviewRequests,
      color: "bg-blue-400",
      textColor: "text-blue-300",
      dotColor: "bg-blue-400",
    },
    {
      label: "Rejected",
      value: rejectedRequests,
      color: "bg-rose-400",
      textColor: "text-rose-300",
      dotColor: "bg-rose-400",
    },
  ];

  const getPercentage = (value: number) => {
    if (totalRequests === 0) return 0;

    return Number(
      ((value / totalRequests) * 100).toFixed(1)
    );
  };

  // METRIC CARD DATA

  const metrics = [
    {
      label: "Total Requests",
      value: totalRequests,
      description: "Total submitted requests",
      icon: FileText,
      iconStyle: "bg-blue-400/10 text-blue-300",
      accent: "from-blue-500/10",
    },
    {
      label: "Pending Approvals",
      value: pendingRequests,
      description: "Awaiting manager review",
      icon: Clock3,
      iconStyle: "bg-amber-400/10 text-amber-300",
      accent: "from-amber-500/10",
    },
    {
      label: "Approved Requests",
      value: approvedRequests,
      description: "Successfully approved",
      icon: CheckCircle2,
      iconStyle: "bg-emerald-400/10 text-emerald-300",
      accent: "from-emerald-500/10",
    },
    {
      label: "Active Workflows",
      value: activeWorkflows,
      description: "Currently available",
      icon: Workflow,
      iconStyle: "bg-violet-400/10 text-violet-300",
      accent: "from-violet-500/10",
    },
  ];

  // DASHBOARD UI

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-[1600px] space-y-8">

        {/* DASHBOARD INTRO */}

        <section className="relative overflow-hidden rounded-2xl border border-blue-400/10 bg-gradient-to-br from-blue-500/[0.09] via-[#111827]/70 to-violet-500/[0.06] p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/[0.10] blur-3xl" />

          <div className="relative">
            <div className="mb-4 flex items-center gap-2 text-sm text-slate-400">
              <Activity size={15} className="text-cyan-400" />
              <span>{currentDate}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {greeting}
              <span className="text-gradient">.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Here is what is happening across your workspace.
            </p>

            {isEmployee && (
              <Link
                href="/requests/create"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-blue-300/20 bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,99,235,0.35)]"
              >
                <Plus size={17} />
                Create Request
              </Link>
            )}
          </div>
        </section>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="rounded-xl border border-rose-400/20 bg-rose-400/10 p-4 text-sm text-rose-300">
            {error}
          </div>
        )}

        {/* LOADING */}

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-sm text-slate-400">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-400/20 border-t-blue-400" />
            Loading dashboard data...
          </div>
        ) : (
          <>

            {/* METRICS */}

            <section>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Workspace Overview
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Your workspace at a glance
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => {
                  const Icon = metric.icon;

                  return (
                    <Card
                      key={metric.label}
                      className={`relative bg-gradient-to-br ${metric.accent} to-transparent`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-slate-400">
                            {metric.label}
                          </p>

                          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white tabular-nums">
                            {metric.value}
                          </h2>
                        </div>

                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${metric.iconStyle}`}
                        >
                          <Icon size={21} strokeWidth={1.8} />
                        </div>
                      </div>

                      <p className="mt-4 text-xs text-slate-500">
                        {metric.description}
                      </p>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* RECENT REQUESTS */}

            <Card>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {isEmployee
                      ? "My Recent Requests"
                      : "Recent Pending Approvals"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    Latest activity from your workspace
                  </p>
                </div>

                <Link
                  href={isEmployee ? "/requests" : "/approvals"}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-cyan-300"
                >
                  View all
                  <ArrowRight size={16} />
                </Link>
              </div>

              {requests.length === 0 ? (
                <div className="py-12 text-center">
                  <FileText
                    size={30}
                    className="mx-auto text-slate-600"
                  />

                  <p className="mt-3 text-sm text-slate-400">
                    No requests available.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                        <th className="px-3 py-4 font-semibold">
                          Request
                        </th>

                        <th className="px-3 py-4 font-semibold">
                          Employee
                        </th>

                        <th className="px-3 py-4 font-semibold">
                          Date
                        </th>

                        <th className="px-3 py-4 font-semibold">
                          Status
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {requests.slice(0, 5).map((request) => (
                        <tr
                          key={request.id}
                          className="border-b border-white/[0.06] last:border-0 transition-colors hover:bg-white/[0.025]"
                        >
                          <td className="px-3 py-5">
                            <p className="font-semibold text-slate-200">
                              {request.workflow_name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              SDV-{String(request.id).padStart(4, "0")}
                            </p>
                          </td>

                          <td className="px-3 py-5 text-slate-300">
                            {request.submitted_by}
                          </td>

                          <td className="px-3 py-5 whitespace-nowrap text-slate-400">
                            {formatDate(request.submitted_at)}
                          </td>

                          <td className="px-3 py-5">
                            <Badge
                              variant={getBadgeVariant(request.status)}
                            >
                              {request.status.replace("_", " ")}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>

            {/* WORKFLOW OVERVIEW */}

            <Card>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Activity size={19} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Workflow Overview
                  </h2>

                  <p className="text-sm text-slate-400">
                    Current request distribution
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                {distribution.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${item.dotColor}`}
                        />

                        <span className="font-medium text-slate-300">
                          {item.label}
                        </span>
                      </div>

                      <span className={`font-medium tabular-nums ${item.textColor}`}>
                        {item.value} ({getPercentage(item.value)}%)
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                        style={{
                          width: `${getPercentage(item.value)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
                <p className="text-sm text-slate-400">
                  Total processed requests
                </p>

                <h2 className="text-2xl font-bold text-white tabular-nums">
                  {totalRequests}
                </h2>
              </div>
            </Card>

          </>
        )}
      </div>
    </DashboardLayout>
  );
}
