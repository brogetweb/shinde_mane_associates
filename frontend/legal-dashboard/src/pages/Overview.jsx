import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  IndianRupee,
  Clock3,
  ArrowUpRight,
  Plus,
  FolderOpen
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

import useCases from "../hooks/useCases";
import Loader from "../components/common/Loader";
import CaseForm from "../components/cases/CaseForm";
import { formatDate } from "../utils/formatDate";
import { formatCurrency } from "../utils/formatCurrency";

const chartData = [
  { month: "Jan", cases: 12 },
  { month: "Feb", cases: 18 },
  { month: "Mar", cases: 15 },
  { month: "Apr", cases: 24 },
  { month: "May", cases: 21 },
  { month: "Jun", cases: 30 },
  { month: "Jul", cases: 27 },
  { month: "Aug", cases: 36 },
  { month: "Sep", cases: 32 },
  { month: "Oct", cases: 41 },
  { month: "Nov", cases: 38 },
  { month: "Dec", cases: 45 }
];

export default function Overview() {
  const { cases, loading, error, fetchCases, addCase } = useCases();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchCases();
  }, [fetchCases]);

  const stats = useMemo(() => {
    const active = cases.filter(
      (item) => ["Active", "New", "Pending", "On Hold"].includes(item.status)
    ).length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const hearings = cases.filter((item) => {
      if (!item.nextHearingDate) return false;

      const date = new Date(item.nextHearingDate);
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
      outstanding: totalFees - paidFees
    };
  }, [cases]);

  const upcomingCases = [...cases]
    .filter((item) => item.nextHearingDate)
    .sort(
      (a, b) =>
        new Date(a.nextHearingDate) - new Date(b.nextHearingDate)
    )
    .slice(0, 5);

  if (loading && !cases.length) {
    return <Loader text="Loading dashboard..." />;
  }

  return (
    <section className="page-section">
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

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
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

      <div className="overview-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">CASE ACTIVITY</p>
              <h2>Case Overview</h2>
            </div>
            <span className="panel-tag">Illustrative trend</span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="caseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8a4658" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#8a4658" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="cases"
                  stroke="#702c3b"
                  strokeWidth={3}
                  fill="url(#caseGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel hearing-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">SCHEDULE</p>
              <h2>Upcoming Hearings</h2>
            </div>
            <Clock3 size={20} />
          </div>

          {upcomingCases.length ? (
            <div className="hearing-list">
              {upcomingCases.map((item) => (
                <div className="hearing-item" key={item._id || item.id}>
                  <div className="hearing-date">
                    <strong>
                      {new Date(item.nextHearingDate).getDate()}
                    </strong>
                    <span>
                      {new Date(item.nextHearingDate).toLocaleString("en-IN", {
                        month: "short"
                      })}
                    </span>
                  </div>

                  <div className="hearing-info">
                    <strong>{item.caseNumber || item.title}</strong>
                    <span>{item.court || "Court not specified"}</span>
                  </div>

                  <ArrowUpRight size={17} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state compact">
              <p>No upcoming hearings recorded.</p>
            </div>
          )}
        </article>
      </div>

      <article className="panel recent-cases-panel">
        <div className="panel-heading">
          <div>
            <p className="panel-eyebrow">CASE REGISTER</p>
            <h2>Recent Cases</h2>
          </div>
        </div>

        {cases.length ? (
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
                {cases.slice(0, 5).map((item) => (
                  <tr key={item._id || item.id}>
                    <td><strong>{item.caseNumber || "—"}</strong></td>
                    <td>{item.title || "—"}</td>
                    <td>{item.clientName || "—"}</td>
                    <td>{formatDate(item.nextHearingDate)}</td>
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

      {showForm && (
        <CaseForm
          onClose={() => setShowForm(false)}
          onSubmit={addCase}
        />
      )}
    </section>
  );
}