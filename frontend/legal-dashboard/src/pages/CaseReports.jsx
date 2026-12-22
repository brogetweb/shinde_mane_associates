
import { useMemo, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  Search,
  RotateCcw,
} from "lucide-react";

import useCases from "../hooks/useCases";
import Loader from "../components/common/Loader";

const dateKey = (value) => {
  if (!value) return "";

  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const csvValue = (value) => {
  let text = String(value ?? "");

  if (/^[\s]*[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

export default function CaseReports() {
  const { cases = [], loading, error } = useCases();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [dateType, setDateType] = useState("filingDate");

  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        item.caseNumber,
        item.caseId,
        item.caseType,
        item.clientName,
        item.advocateName,
        item.court,
        item.courtName,
      ].some((value) =>
        String(value || "").toLowerCase().includes(query)
      );

      const matchesStatus =
        status === "all" ||
        String(item.status || "").toLowerCase() === status.toLowerCase();

      const date = dateKey(item[dateType]);

      const matchesFrom = !fromDate || (date && date >= fromDate);
      const matchesTo = !toDate || (date && date <= toDate);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [cases, search, status, fromDate, toDate, dateType]);

  const totalFees = filteredCases.reduce(
    (sum, item) => sum + Number(item.totalFees || 0),
    0
  );

  const paidFees = filteredCases.reduce(
    (sum, item) =>
      sum +
      Number(
        item.paidFees ??
          item.paidAmount ??
          (Array.isArray(item.payments)
            ? item.payments.reduce(
                (total, payment) => total + Number(payment.amount || 0),
                0
              )
            : 0)
      ),
    0
  );

  const exportCSV = () => {
    const headers = [
      "Case Number",
      "Case ID",
      "Case Type",
      "Status",
      "Client Name",
      "Client Mobile",
      "Client Email",
      "Court",
      "Judge",
      "Filing Date",
      "Next Hearing Date",
      "Total Fees",
      "Paid Fees",
      "Description",
    ];

    const rows = filteredCases.map((item) => [
      item.caseNumber,
      item.caseId,
      item.caseType,
      item.status,
      item.clientName,
      item.clientMobile || item.mobile,
      item.clientEmail || item.email,
      item.court || item.courtName,
      item.judge || item.judgeName,
      dateKey(item.filingDate),
      dateKey(item.nextHearingDate),
      item.totalFees,
      item.paidFees ?? item.paidAmount,
      item.description,
    ]);

    const csv = [
      headers.map(csvValue).join(","),
      ...rows.map((row) => row.map(csvValue).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `case-report-${dateKey(new Date())}.csv`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetFilters = () => {
    setSearch("");
    setStatus("all");
    setFromDate("");
    setToDate("");
    setDateType("filingDate");
  };

  if (loading) return <Loader />;

  return (
    <div className="case-reports-page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">CASE MANAGEMENT</span>
          <h1>Case Reports</h1>
          <p>Generate case reports using date and status filters.</p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={exportCSV}
          disabled={filteredCases.length === 0}
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {error && (
        <div className="case-page-error">
          {typeof error === "string" ? error : "Unable to load case reports."}
        </div>
      )}

      <div className="case-report-summary">
        <div>
          <span>Matching Cases</span>
          <strong>{filteredCases.length}</strong>
        </div>

        <div>
          <span>Total Fees</span>
          <strong>₹{totalFees.toLocaleString("en-IN")}</strong>
        </div>

        <div>
          <span>Paid Fees</span>
          <strong>₹{paidFees.toLocaleString("en-IN")}</strong>
        </div>

        <div>
          <span>Outstanding</span>
          <strong>
            ₹{Math.max(0, totalFees - paidFees).toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      <section className="case-report-panel">
        <div className="case-report-panel-heading">
          <div>
            <FileSpreadsheet size={21} />
            <h2>Report Filters</h2>
          </div>

          <button
            type="button"
            className="secondary-btn"
            onClick={resetFilters}
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        <div className="case-report-filters">
          <label>
            Search
            <div className="case-report-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Case number, client, court..."
              />
            </div>
          </label>

          <label>
            Case Status
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {[...new Set(cases.map((item) => item.status).filter(Boolean))]
                .sort()
                .map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
            </select>
          </label>

          <label>
            Filter Date By
            <select
              value={dateType}
              onChange={(e) => setDateType(e.target.value)}
            >
              <option value="filingDate">Filing Date</option>
              <option value="nextHearingDate">Next Hearing Date</option>
            </select>
          </label>

          <label>
            From Date
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </label>

          <label>
            To Date
            <input
              type="date"
              min={fromDate || undefined}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </label>
        </div>

        <div className="case-report-result">
          <span>{filteredCases.length} matching records</span>

          <button
            type="button"
            className="primary-btn"
            disabled={!filteredCases.length}
            onClick={exportCSV}
          >
            <Download size={16} />
            Download Report
          </button>
        </div>
      </section>

      <section className="case-report-table-panel">
        <h2>Report Preview</h2>

        <div className="case-report-table-wrapper">
          <table className="case-report-table">
            <thead>
              <tr>
                <th>Case Number</th>
                <th>Client</th>
                <th>Case Type</th>
                <th>Status</th>
                <th>Filing Date</th>
                <th>Next Hearing</th>
                <th>Total Fees</th>
              </tr>
            </thead>

            <tbody>
              {filteredCases.map((item) => (
                <tr key={item._id || item.id}>
                  <td>{item.caseNumber || item.caseId || "—"}</td>
                  <td>{item.clientName || "—"}</td>
                  <td>{item.caseType || "—"}</td>
                  <td>{item.status || "—"}</td>
                  <td>{dateKey(item.filingDate) || "—"}</td>
                  <td>{dateKey(item.nextHearingDate) || "—"}</td>
                  <td>
                    ₹{Number(item.totalFees || 0).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}

              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan="7" className="case-report-empty">
                    No cases match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
