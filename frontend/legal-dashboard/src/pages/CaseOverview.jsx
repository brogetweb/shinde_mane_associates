
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import useCases from "../hooks/useCases";
import Loader from "../components/common/Loader";

const getDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (value) => {
  const date = getDate(value);
  return date
    ? date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Not scheduled";
};

export default function CaseOverview() {
  const { cases = [], loading, error } = useCases();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const stats = useMemo(() => {
    const active = cases.filter(
      (item) => item.status?.toLowerCase() === "active"
    );

    const completed = cases.filter(
      (item) => item.status?.toLowerCase() === "completed"
    );

    const upcoming = cases.filter((item) => {
      const date = getDate(item.nextHearingDate);
      return date && date >= today;
    });

    return [
      {
        title: "Total Cases",
        value: cases.length,
        icon: BriefcaseBusiness,
        className: "case-stat-wine",
      },
      {
        title: "Active Cases",
        value: active.length,
        icon: Clock,
        className: "case-stat-blue",
      },
      {
        title: "Upcoming Hearings",
        value: upcoming.length,
        icon: CalendarDays,
        className: "case-stat-gold",
      },
      {
        title: "Completed Cases",
        value: completed.length,
        icon: CheckCircle2,
        className: "case-stat-green",
      },
    ];
  }, [cases]);

  const upcomingHearings = useMemo(() => {
    return cases
      .filter((item) => {
        const date = getDate(item.nextHearingDate);
        return date && date >= today;
      })
      .sort(
        (a, b) =>
          getDate(a.nextHearingDate) - getDate(b.nextHearingDate)
      )
      .slice(0, 8);
  }, [cases]);

  if (loading) return <Loader />;

  return (
    <div className="case-overview-page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">CASE MANAGEMENT</span>
          <h1>Case Overview</h1>
          <p>Monitor your cases and upcoming court hearings.</p>
        </div>

        <Link to="/cases" className="primary-btn">
          <BriefcaseBusiness size={17} />
          Manage Cases
        </Link>
      </div>

      {error && (
        <div className="case-page-error">
          {typeof error === "string" ? error : "Unable to load cases."}
        </div>
      )}

      <div className="case-overview-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="case-overview-stat" key={stat.title}>
              <div className={`case-overview-stat-icon ${stat.className}`}>
                <Icon size={22} />
              </div>

              <div>
                <span>{stat.title}</span>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <section className="case-overview-panel">
        <div className="case-overview-panel-header">
          <div>
            <h2>Upcoming Hearings</h2>
            <p>Your next scheduled court hearings.</p>
          </div>

          <Link to="/hearings" className="text-link">
            View Calendar <ArrowRight size={16} />
          </Link>
        </div>

        {upcomingHearings.length === 0 ? (
          <div className="case-empty-state">
            <CalendarDays size={30} />
            <h3>No Upcoming Hearings</h3>
            <p>There are no upcoming hearing dates recorded.</p>
          </div>
        ) : (
          <div className="upcoming-hearings-list">
            {upcomingHearings.map((item) => (
              <div
                className="upcoming-hearing-item"
                key={item._id || item.id}
              >
                <div className="hearing-date-box">
                  <strong>
                    {getDate(item.nextHearingDate)?.getDate()}
                  </strong>
                  <span>
                    {getDate(item.nextHearingDate)?.toLocaleDateString(
                      "en-IN",
                      { month: "short" }
                    )}
                  </span>
                </div>

                <div className="upcoming-hearing-info">
                  <h3>{item.caseNumber || item.caseId || "Case"}</h3>
                  <p>
                    {item.caseType || "Legal Matter"} ·{" "}
                    {item.clientName || "Client not specified"}
                  </p>
                  <span>
                    {item.court || item.courtName || "Court not specified"}
                  </span>
                </div>

                <span className="case-status-label">
                  {item.status || "New"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="case-overview-quick-links">
        <Link to="/cases">
          <BriefcaseBusiness size={20} />
          <span>All Cases</span>
          <ArrowRight size={17} />
        </Link>

        <Link to="/hearings">
          <CalendarDays size={20} />
          <span>Hearing Calendar</span>
          <ArrowRight size={17} />
        </Link>

        <Link to="/case-documents">
          <CalendarDays size={20} />
          <span>Case Documents</span>
          <ArrowRight size={17} />
        </Link>

        <Link to="/case-reports">
          <ArrowRight size={20} />
          <span>Case Reports</span>
          <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}
