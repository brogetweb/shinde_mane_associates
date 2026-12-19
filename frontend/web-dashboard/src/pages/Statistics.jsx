
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Eye,
  Users,
  MessageSquare,
  Clock,
  RefreshCw,
  Trash2,
  BarChart3,
  FileText,
} from "lucide-react";

import {
  getWebsiteVisitStats,
  getEnquiryStats,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../services/api";

import "../styles/statistics.css";

const STATUS_OPTIONS = [
  "new",
  "contacted",
  "resolved",
];

export default function Statistics() {
  const [visitStats, setVisitStats] = useState(null);
  const [enquiryStats, setEnquiryStats] = useState(null);
  const [enquiries, setEnquiries] = useState([]);

  const [period, setPeriod] = useState("7days");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [visits, enquirySummary, enquiryList] =
        await Promise.all([
          getWebsiteVisitStats(period),
          getEnquiryStats(),
          getAllEnquiries(),
        ]);

      setVisitStats(visits);
      setEnquiryStats(enquirySummary);

      setEnquiries(
        Array.isArray(enquiryList)
          ? enquiryList
          : enquiryList?.data || []
      );
    } catch (err) {
      console.error("Statistics fetching error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard statistics. Please check your login and backend APIs."
      );
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id);

      await updateEnquiryStatus(id, status);

      await fetchDashboardData();
    } catch (err) {
      console.error("Status update error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to update enquiry status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    try {
      await deleteEnquiry(id);
      await fetchDashboardData();
    } catch (err) {
      console.error("Enquiry deletion error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to delete enquiry."
      );
    }
  };

  const totalEnquiries = enquiryStats?.total ?? enquiries.length;

  const statusCounts = enquiryStats?.byStatus || {};

  const newEnquiries = statusCounts.new || 0;
  const contactedEnquiries = statusCounts.contacted || 0;
  const resolvedEnquiries = statusCounts.resolved || 0;

  const chartData = useMemo(() => {
    return (visitStats?.dailyVisits || []).map((item) => ({
      date: new Date(
        `${item.date}T00:00:00`
      ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      visits: item.visits,
    }));
  }, [visitStats]);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusClass = (status) => {
    return `enquiry-status status-${String(status || "new")
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "")}`;
  };

  return (
    <div className="statistics-page">

      {/* PAGE HEADER */}
      <div className="statistics-header">
        <div>
          <span className="statistics-eyebrow">
            WEBSITE PERFORMANCE
          </span>

          <h2>Statistics & Enquiries</h2>

          <p>
            Monitor website traffic and manage contact enquiries.
          </p>
        </div>

        <button
          className="statistics-refresh"
          onClick={fetchDashboardData}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="statistics-error">
          {error}
        </div>
      )}

      {/* OVERVIEW CARDS */}
      <div className="statistics-cards">

        <div className="statistics-card">
          <div className="statistics-card-icon">
            <Eye />
          </div>

          <div>
            <span>Total Website Visits</span>
            <h3>
              {loading
                ? "..."
                : (visitStats?.totalVisits ?? 0).toLocaleString("en-IN")}
            </h3>
            <p>All recorded page views</p>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-card-icon">
            <Users />
          </div>

          <div>
            <span>Unique Visitors</span>
            <h3>
              {loading
                ? "..."
                : (visitStats?.uniqueVisitors ?? 0).toLocaleString("en-IN")}
            </h3>
            <p>Estimated visitors in selected period</p>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-card-icon">
            <MessageSquare />
          </div>

          <div>
            <span>Total Enquiries</span>
            <h3>
              {loading ? "..." : totalEnquiries}
            </h3>
            <p>Contact form submissions</p>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-card-icon">
            <Clock />
          </div>

          <div>
            <span>New Enquiries</span>
            <h3>
              {loading ? "..." : newEnquiries}
            </h3>
            <p>Awaiting follow-up</p>
          </div>
        </div>

      </div>

      {/* ENQUIRY STATUS SUMMARY */}
      <div className="statistics-status-row">
        <div>
          <span>New</span>
          <strong>{loading ? "..." : newEnquiries}</strong>
        </div>

        <div>
          <span>Contacted</span>
          <strong>{loading ? "..." : contactedEnquiries}</strong>
        </div>

        <div>
          <span>Resolved</span>
          <strong>{loading ? "..." : resolvedEnquiries}</strong>
        </div>
      </div>

      {/* WEBSITE TRAFFIC */}
      <section className="statistics-panel">
        <div className="statistics-panel-heading">
          <div>
            <h3>
              <BarChart3 size={19} />
              Website Traffic
            </h3>

            <p>Daily website visits</p>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
        </div>

        <div className="statistics-chart">
          {chartData.length > 0 ? (
            <div className="traffic-chart">
              {chartData.map((item, index) => {
                const maximum = Math.max(
                  ...chartData.map((entry) => entry.visits),
                  1
                );

                const height = Math.max(
                  (item.visits / maximum) * 100,
                  item.visits > 0 ? 5 : 0
                );

                return (
                  <div
                    className="traffic-bar-item"
                    key={`${item.date}-${index}`}
                  >
                    <span className="traffic-value">
                      {item.visits}
                    </span>

                    <div className="traffic-bar-track">
                      <div
                        className="traffic-bar"
                        style={{ height: `${height}%` }}
                        title={`${item.visits} visits`}
                      />
                    </div>

                    <span className="traffic-date">
                      {item.date}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="statistics-empty">
              {loading
                ? "Loading traffic data..."
                : "No website visits recorded for this period."}
            </div>
          )}
        </div>

        <div className="traffic-period-total">
          <span>Visits in selected period</span>
          <strong>
            {(visitStats?.periodVisits ?? 0).toLocaleString("en-IN")}
          </strong>
        </div>
      </section>

      {/* POPULAR PAGES */}
      <section className="statistics-panel">
        <div className="statistics-panel-heading">
          <div>
            <h3>
              <FileText size={19} />
              Most Visited Pages
            </h3>

            <p>Pages receiving the most visits in the selected period</p>
          </div>
        </div>

        <div className="popular-pages-list">
          {visitStats?.popularPages?.length > 0 ? (
            visitStats.popularPages.map((page, index) => (
              <div className="popular-page-row" key={page.page}>
                <span className="popular-page-rank">
                  {index + 1}
                </span>

                <span className="popular-page-name">
                  {page.page}
                </span>

                <strong>{page.visits}</strong>
              </div>
            ))
          ) : (
            <div className="statistics-empty">
              No page data available.
            </div>
          )}
        </div>
      </section>

      {/* ALL ENQUIRIES */}
      <section className="statistics-panel enquiries-panel">
        <div className="statistics-panel-heading">
          <div>
            <h3>
              <MessageSquare size={19} />
              Contact Us Enquiries
            </h3>

            <p>
              All enquiries submitted through your website contact form
            </p>
          </div>

          <span className="enquiry-total">
            {enquiries.length} Records
          </span>
        </div>

        <div className="enquiries-table-scroll">
          <table className="statistics-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact Details</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="table-empty">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan="7" className="table-empty">
                    No enquiries received yet.
                  </td>
                </tr>
              ) : (
                enquiries.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <strong>{item.name || "-"}</strong>
                    </td>

                    <td>
                      <div>{item.email || "-"}</div>
                      <small>{item.phone || ""}</small>
                    </td>

                    <td>{item.subject || "-"}</td>

                    <td className="enquiry-message-cell">
                      {item.message || "-"}
                    </td>

                    <td>{formatDate(item.createdAt)}</td>

                    <td>
                      <select
                        className={getStatusClass(item.status)}
                        value={item.status || "new"}
                        disabled={updatingId === item._id}
                        onChange={(e) =>
                          handleStatusChange(
                            item._id,
                            e.target.value
                          )
                        }
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option
                            key={status}
                            value={status}
                          >
                            {status.charAt(0).toUpperCase() +
                              status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="enquiry-delete-button"
                        title="Delete enquiry"
                        onClick={() => handleDelete(item._id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
