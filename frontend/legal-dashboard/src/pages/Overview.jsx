
import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  IndianRupee,
  Clock3,
  ArrowUpRight,
  Plus,
  FolderOpen,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import useCases from "../hooks/useCases";
import Loader from "../components/common/Loader";
import CaseForm from "../components/cases/CaseForm";
import { formatDate } from "../utils/formatDate";
import { formatCurrency } from "../utils/formatCurrency";

export default function Overview() {
  const { cases, loading, error, fetchCases, addCase } = useCases();

  const [showForm, setShowForm] = useState(false);

  // Fetch cases from backend
  useEffect(() => {
    fetchCases();
  }, [fetchCases]);

  // Dashboard statistics
  const stats = useMemo(() => {
    const active = cases.filter((item) =>
      ["Active", "New", "Pending", "On Hold"].includes(item.status)
    ).length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const hearings = cases.filter((item) => {
      if (!item.nextHearingDate) return false;

      const date = new Date(item.nextHearingDate);

      if (Number.isNaN(date.getTime())) return false;

      date.setHours(0, 0, 0, 0);

      return date >= today;
    }).length;

    const totalFees = cases.reduce(
      (sum, item) => sum + Number(item.totalFees || 0),
      0
    );

    const paidFees = cases.reduce(
      (sum, item) => sum + Number(item.paidFees || 0),
      0
    );

    return {
      total: cases.length,
      active,
      hearings,
      outstanding: totalFees - paidFees,
    };
  }, [cases]);

  // Actual monthly case registrations from MongoDB
  const chartData = useMemo(() => {
    const today = new Date();

    // Generate the previous 12 months
    const months = Array.from({ length: 12 }, (_, index) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - (11 - index),
        1
      );

      return {
        year: date.getFullYear(),
        monthIndex: date.getMonth(),
        month: date.toLocaleString("en-IN", {
          month: "short",
        }),
        cases: 0,
      };
    });

    // Count actual cases according to createdAt
    cases.forEach((item) => {
      if (!item.createdAt) return;

      const createdDate = new Date(item.createdAt);

      if (Number.isNaN(createdDate.getTime())) return;

      const monthData = months.find(
        (month) =>
          month.year === createdDate.getFullYear() &&
          month.monthIndex === createdDate.getMonth()
      );

      if (monthData) {
        monthData.cases += 1;
      }
    });

    return months;
  }, [cases]);

  // Upcoming hearings
  const upcomingCases = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return [...cases]
      .filter((item) => {
        if (!item.nextHearingDate) return false;

        const date = new Date(item.nextHearingDate);

        if (Number.isNaN(date.getTime())) return false;

        date.setHours(0, 0, 0, 0);

        return date >= today;
      })
      .sort(
        (a, b) =>
          new Date(a.nextHearingDate) -
          new Date(b.nextHearingDate)
      )
      .slice(0, 5);
  }, [cases]);

  // Recent cases
  const recentCases = useMemo(() => {
    return [...cases]
      .sort((a, b) => {
        return (
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
        );
      })
      .slice(0, 5);
  }, [cases]);

  if (loading && !cases.length) {
    return <Loader text="Loading dashboard..." />;
  }

  return (
    <section className="page-section">

      {/* PAGE HEADER */}
      <div className="page-heading-row">
        <div>
          <p className="page-eyebrow">YOUR WORKSPACE</p>

          <h1>Overview</h1>

          <p className="page-description">
            A summary of your firm's legal practice.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add New Case
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <div className="stats-grid">

        {/* TOTAL CASES */}
        <article className="stat-card">
          <div className="stat-card-top">
            <span>Total Cases</span>

            <div className="stat-icon wine-icon">
              <BriefcaseBusiness size={20} />
            </div>
          </div>

          <h2>{stats.total}</h2>

          <p>All registered cases</p>
        </article>

        {/* ACTIVE CASES */}
        <article className="stat-card">
          <div className="stat-card-top">
            <span>Active Cases</span>

            <div className="stat-icon gold-icon">
              <FolderOpen size={20} />
            </div>
          </div>

          <h2>{stats.active}</h2>

          <p>Currently in progress</p>
        </article>

        {/* UPCOMING HEARINGS */}
        <article className="stat-card">
          <div className="stat-card-top">
            <span>Upcoming Hearings</span>

            <div className="stat-icon green-icon">
              <CalendarDays size={20} />
            </div>
          </div>

          <h2>{stats.hearings}</h2>

          <p>Cases with future hearing dates</p>
        </article>

        {/* OUTSTANDING FEES */}
        <article className="stat-card">
          <div className="stat-card-top">
            <span>Outstanding Fees</span>

            <div className="stat-icon rose-icon">
              <IndianRupee size={20} />
            </div>
          </div>

          <h2 className="stat-currency">
            {formatCurrency(stats.outstanding)}
          </h2>

          <p>Pending client payments</p>
        </article>

      </div>

      {/* CHART AND HEARINGS */}
      <div className="overview-grid">

        {/* ACTUAL CASE CHART */}
        <article className="panel chart-panel">

          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">
                CASE ACTIVITY
              </p>

              <h2>Case Overview</h2>
            </div>

            <span className="panel-tag">
              Last 12 months
            </span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">

              <AreaChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 15,
                  left: 0,
                  bottom: 0,
                }}
              >

                <defs>
                  <linearGradient
                    id="caseGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#8a4658"
                      stopOpacity={0.28}
                    />

                    <stop
                      offset="95%"
                      stopColor="#8a4658"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eee7df"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#827a74",
                    fontSize: 12,
                  }}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#827a74",
                    fontSize: 12,
                  }}
                />

                <Tooltip
                  formatter={(value) => [
                    `${value} cases`,
                    "New Cases",
                  ]}
                  labelFormatter={(label) => `Month: ${label}`}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #eee7df",
                    fontFamily: "DM Sans",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="cases"
                  name="New Cases"
                  stroke="#702c3b"
                  strokeWidth={3}
                  fill="url(#caseGradient)"
                  activeDot={{
                    r: 6,
                    stroke: "#702c3b",
                    strokeWidth: 2,
                    fill: "#ffffff",
                  }}
                />

              </AreaChart>

            </ResponsiveContainer>
          </div>

        </article>

        {/* UPCOMING HEARINGS */}
        <article className="panel hearing-panel">

          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">
                SCHEDULE
              </p>

              <h2>Upcoming Hearings</h2>
            </div>

            <Clock3 size={20} />
          </div>

          {upcomingCases.length ? (

            <div className="hearing-list">

              {upcomingCases.map((item) => {
                const hearingDate = new Date(
                  item.nextHearingDate
                );

                return (
                  <div
                    className="hearing-item"
                    key={item._id || item.id}
                  >

                    <div className="hearing-date">
                      <strong>
                        {hearingDate.getDate()}
                      </strong>

                      <span>
                        {hearingDate.toLocaleString("en-IN", {
                          month: "short",
                        })}
                      </span>
                    </div>

                    <div className="hearing-info">
                      <strong>
                        {item.caseNumber || item.title}
                      </strong>

                      <span>
                        {item.court || "Court not specified"}
                      </span>
                    </div>

                    <ArrowUpRight size={17} />

                  </div>
                );
              })}

            </div>

          ) : (

            <div className="empty-state compact">
              <p>No upcoming hearings recorded.</p>
            </div>

          )}

        </article>

      </div>

      {/* RECENT CASES */}
      <article className="panel recent-cases-panel">

        <div className="panel-heading">
          <div>
            <p className="panel-eyebrow">
              CASE REGISTER
            </p>

            <h2>Recent Cases</h2>
          </div>
        </div>

        {recentCases.length ? (

          <div className="table-wrapper">

            <table className="data-table">

              <thead>
                <tr>
                  <th>Case Number</th>
                  <th>Title</th>
                  <th>Client</th>
                  <th>Next Hearing</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {recentCases.map((item) => (
                  <tr key={item._id || item.id}>

                    <td>
                      <strong>
                        {item.caseNumber || "—"}
                      </strong>
                    </td>

                    <td>
                      {item.title || "—"}
                    </td>

                    <td>
                      {item.clientName || "—"}
                    </td>

                    <td>
                      {formatDate(item.nextHearingDate)}
                    </td>

                    <td>
                      <span className="status-badge">
                        {item.status || "New"}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="empty-state">
            <p>Your case register is currently empty.</p>
          </div>

        )}

      </article>

      {/* ADD CASE MODAL */}
      {showForm && (
        <CaseForm
          onClose={() => setShowForm(false)}
          onSubmit={addCase}
        />
      )}

    </section>
  );
}
