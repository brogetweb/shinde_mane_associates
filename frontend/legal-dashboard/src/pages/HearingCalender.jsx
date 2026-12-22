
import { useMemo, useState } from "react";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  FileSpreadsheet,
} from "lucide-react";

import useCases from "../hooks/useCases";
import Loader from "../components/common/Loader";

/* =====================================================
   DATE HELPERS
===================================================== */

const toDateKey = (value) => {
  if (!value) return "";

  if (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}/.test(value)
  ) {
    return value.slice(0, 10);
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

/* =====================================================
   CSV HELPERS
===================================================== */

const escapeCsv = (value) => {
  let text =
    value === null || value === undefined
      ? ""
      : String(value);

  // Prevent CSV formula injection
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

const getHearingReportRows = (hearings) => {
  return hearings.map((item) => [
    item.hearingDateKey,
    item.caseNumber || "",
    item.caseId || "",
    item.caseType || "",
    item.status || "",
    item.clientName || "",
    item.mobile || "",
    item.email || "",
    item.advocateName || "",
    item.courtName || item.court || "",
    item.courtLocation || "",
    item.judgeName || "",
    item.totalFees ?? "",
    item.notes || "",
  ]);
};

/* =====================================================
   HEARING CALENDAR
===================================================== */

export default function HearingCalendar() {
  const {
    cases = [],
    loading,
    error,
  } = useCases();

  /* ==========================================
     STATES
  ========================================== */

  const [selectedDate, setSelectedDate] = useState(
    toDateKey(new Date())
  );

  const [search, setSearch] = useState("");

  const [monthDate, setMonthDate] = useState(
    new Date()
  );

  const [actionMessage, setActionMessage] = useState("");

  /* ==========================================
     HEARING RECORDS
  ========================================== */

  const hearingCases = useMemo(() => {
    const query = search.trim().toLowerCase();

    return cases
      .filter((item) => Boolean(item.nextHearingDate))
      .map((item) => ({
        ...item,
        hearingDateKey: toDateKey(item.nextHearingDate),
      }))
      .filter((item) => {
        const searchableText = [
          item.caseNumber,
          item.caseId,
          item.clientName,
          item.caseType,
          item.courtName,
          item.court,
          item.advocateName,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      })
      .filter((item) => Boolean(item.hearingDateKey))
      .sort((a, b) =>
        a.hearingDateKey.localeCompare(b.hearingDateKey)
      );
  }, [cases, search]);

  /* ==========================================
     SELECTED DATE HEARINGS
  ========================================== */

  const selectedHearings = useMemo(() => {
    return hearingCases.filter(
      (item) => item.hearingDateKey === selectedDate
    );
  }, [hearingCases, selectedDate]);

  /* ==========================================
     CALENDAR DATA
  ========================================== */

  const monthStart = new Date(
    monthDate.getFullYear(),
    monthDate.getMonth(),
    1
  );

  const daysInMonth = new Date(
    monthDate.getFullYear(),
    monthDate.getMonth() + 1,
    0
  ).getDate();

  const firstDay = monthStart.getDay();

  const hearingDates = useMemo(() => {
    return new Set(
      hearingCases.map((item) => item.hearingDateKey)
    );
  }, [hearingCases]);

  /* ==========================================
     MONTH NAVIGATION
  ========================================== */

  const changeMonth = (amount) => {
    setMonthDate(
      new Date(
        monthDate.getFullYear(),
        monthDate.getMonth() + amount,
        1
      )
    );
  };

  /* ==========================================
     DATE SELECTION
  ========================================== */

  const handleDateSelection = (dateKey) => {
    setSelectedDate(dateKey);
    setActionMessage("");
  };

  const handleOpenHearingDate = (dateKey) => {
    setSelectedDate(dateKey);

    const date = new Date(`${dateKey}T00:00:00`);

    setMonthDate(
      new Date(
        date.getFullYear(),
        date.getMonth(),
        1
      )
    );

    setActionMessage("");
  };

  /* ==========================================
     EXPORT SELECTED DATE CSV
  ========================================== */

  const handleExportSelectedDate = () => {
    setActionMessage("");

    if (!selectedHearings.length) {
      setActionMessage(
        "No hearing records available for this date."
      );
      return;
    }

    try {
      const headers = [
        "Hearing Date",
        "Case Number",
        "Reference ID",
        "Case Type",
        "Status",
        "Client Name",
        "Mobile",
        "Email",
        "Advocate Name",
        "Court Name",
        "Court Location",
        "Judge Name",
        "Total Fees",
        "Notes",
      ];

      const rows = getHearingReportRows(selectedHearings);

      const csvContent =
        "\uFEFF" +
        [headers, ...rows]
          .map((row) =>
            row.map(escapeCsv).join(",")
          )
          .join("\r\n");

      const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `hearing-report-${selectedDate}.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

      setActionMessage(
        `Successfully exported ${selectedHearings.length} hearing records.`
      );
    } catch (err) {
      console.error("Hearing export failed:", err);

      setActionMessage(
        "Unable to export hearing data. Please try again."
      );
    }
  };

  /* ==========================================
     LOADER
  ========================================== */

  if (loading) {
    return <Loader text="Loading hearing calendar..." />;
  }

  /* ==========================================
     PAGE UI
  ========================================== */

  return (
    <div className="hearing-calendar-page">

      {/* PAGE HEADER */}

      <div className="page-header">
        <div>
          <span className="page-eyebrow">
            CASE MANAGEMENT
          </span>

          <h1>Hearing Calendar</h1>

          <p>
            View and manage date-wise court hearings.
          </p>
        </div>
      </div>

      {/* ERRORS */}

      {error && (
        <div className="case-page-error">
          {typeof error === "string"
            ? error
            : "Unable to load hearings."}
        </div>
      )}

      {/* ACTION MESSAGE */}

      {actionMessage && (
        <div className="hearing-action-message">
          {actionMessage}
        </div>
      )}

      {/* CALENDAR AND SELECTED HEARINGS */}

      <div className="hearing-calendar-layout">

        {/* CALENDAR */}

        <section className="hearing-calendar-card">

          <div className="calendar-heading">

            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={19} />
            </button>

            <h2>
              {monthDate.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
            </h2>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={19} />
            </button>

          </div>

          <div className="calendar-grid">

            {[
              "Sun",
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
            ].map((day) => (
              <div
                className="calendar-weekday"
                key={day}
              >
                {day}
              </div>
            ))}

            {/* EMPTY DAYS */}

            {Array.from({
              length: firstDay,
            }).map((_, index) => (
              <div
                className="calendar-day empty"
                key={`empty-${index}`}
              />
            ))}

            {/* MONTH DAYS */}

            {Array.from({
              length: daysInMonth,
            }).map((_, index) => {
              const day = index + 1;

              const date = new Date(
                monthDate.getFullYear(),
                monthDate.getMonth(),
                day
              );

              const dateKey = toDateKey(date);

              const hasHearing = hearingDates.has(dateKey);

              const isToday =
                dateKey === toDateKey(new Date());

              return (
                <button
                  type="button"
                  key={day}
                  className={[
                    "calendar-day",
                    selectedDate === dateKey
                      ? "selected"
                      : "",
                    hasHearing
                      ? "has-hearing"
                      : "",
                    isToday
                      ? "today"
                      : "",
                  ].join(" ")}
                  onClick={() =>
                    handleDateSelection(dateKey)
                  }
                  aria-label={`${day}${hasHearing ? ", has scheduled hearings" : ""}`}
                >
                  {day}

                  {hasHearing && <span />}
                </button>
              );
            })}

          </div>

          <div className="calendar-legend">
            <span />
            Scheduled hearing
          </div>

        </section>

        {/* SELECTED DATE HEARINGS */}

        <section className="hearing-list-card">

          <div className="hearing-list-heading">

            <div className="hearing-list-title">

              <span className="page-eyebrow">
                SELECTED DATE
              </span>

              <h2>{formatDate(selectedDate)}</h2>

              <p>
                {selectedHearings.length} hearing(s) scheduled
              </p>

            </div>

            <CalendarDays size={25} />

          </div>

          {/* EXPORT BUTTON */}

          <div className="hearing-action-buttons">

            <button
              type="button"
              className="hearing-export-button"
              onClick={handleExportSelectedDate}
              disabled={!selectedHearings.length}
            >
              <Download size={17} />
              Export CSV
            </button>

          </div>

          {/* SEARCH */}

          <div className="hearing-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search case or client..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          {/* SELECTED HEARING LIST */}

          {selectedHearings.length === 0 ? (

            <div className="case-empty-state">

              <CalendarDays size={30} />

              <h3>No Hearings on This Date</h3>

              <p>
                Select another date to view scheduled hearings.
              </p>

            </div>

          ) : (

            <div className="selected-hearings-list">

              {selectedHearings.map((item) => (

                <div
                  className="selected-hearing-item"
                  key={item._id || item.id}
                >

                  <div>

                    <strong>
                      {item.caseNumber ||
                        item.caseId ||
                        "Case"}
                    </strong>

                    <p>
                      {item.clientName ||
                        "Client not specified"}
                    </p>

                    <span>
                      {item.caseType || "Legal Matter"} ·{" "}
                      {item.courtName ||
                        item.court ||
                        "Court not specified"}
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

      </div>

      {/* ALL SCHEDULED HEARINGS */}

      <section className="all-hearings-card">

        <div className="case-overview-panel-header">

          <div>
            <h2>All Scheduled Hearings</h2>

            <p>
              Search results across all hearing dates.
            </p>
          </div>

          <strong>
            {hearingCases.length} records
          </strong>

        </div>

        {/* EMPTY STATE */}

        {hearingCases.length === 0 ? (

          <div className="case-empty-state">
            <FileSpreadsheet size={30} />

            <h3>No Hearing Records Found</h3>

            <p>
              No scheduled hearings match your search.
            </p>
          </div>

        ) : (

          <div className="all-hearings-list">

            {hearingCases.map((item) => (

              <button
                type="button"
                key={item._id || item.id}
                onClick={() =>
                  handleOpenHearingDate(item.hearingDateKey)
                }
              >

                <span>
                  {formatDate(item.hearingDateKey)}
                </span>

                <strong>
                  {item.caseNumber ||
                    item.caseId ||
                    "Case"}
                </strong>

                <span>
                  {item.clientName ||
                    "Client not specified"}
                </span>

                <ChevronRight size={17} />

              </button>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}
