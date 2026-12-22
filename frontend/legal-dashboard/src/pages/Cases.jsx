
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  X,
  Files,
  Download,
  CalendarDays,
  RotateCcw,
  RefreshCw,
  BriefcaseBusiness,
  FolderOpen,
  ChevronDown,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import useCases from "../hooks/useCases";
import useDebounce from "../hooks/useDebounce";

import Loader from "../components/common/Loader";
import CaseForm from "../components/cases/CaseForm";
import CaseTable from "../components/cases/CaseTable";
import CaseDetails from "../components/cases/CaseDetails";
import CaseDocuments from "../components/cases/CaseDocuments";
import ConfirmDialog from "../components/common/ConfirmDialog";

import { CASE_STATUSES } from "../data/caseOptions";

/* =====================================================
   HELPERS
===================================================== */

const getDateInputValue = (value) => {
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

const escapeCsv = (value) => {
  let text =
    value === null || value === undefined
      ? ""
      : String(value);

  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =====================================================
   CASE MANAGEMENT
===================================================== */

export default function Cases() {
  const {
    cases = [],
    loading,
    error,
    fetchCases,
    addCase,
    editCase,
    deleteCase,
  } = useCases();

  /* ==========================================
     SEARCH AND FILTERS
  ========================================== */

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [selectedHearingDate, setSelectedHearingDate] =
    useState("");

  const [hearingFrom, setHearingFrom] = useState("");
  const [hearingTo, setHearingTo] = useState("");

  const [showFilters, setShowFilters] = useState(true);

  const debouncedSearch = useDebounce(search);

  /* ==========================================
     PAGINATION
  ========================================== */

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  /* ==========================================
     MODALS
  ========================================== */

  const [showForm, setShowForm] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [viewingCase, setViewingCase] = useState(null);
  const [documentsCase, setDocumentsCase] = useState(null);
  const [deletingCase, setDeletingCase] = useState(null);

  const [actionError, setActionError] = useState("");

  /* ==========================================
     FILTER HANDLERS
  ========================================== */

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  const handleSelectedHearingDateChange = (value) => {
    setSelectedHearingDate(value);
    setHearingFrom("");
    setHearingTo("");
    setCurrentPage(1);
    setActionError("");
  };

  const handleHearingFromChange = (value) => {
    setHearingFrom(value);
    setSelectedHearingDate("");
    setCurrentPage(1);
    setActionError("");
  };

  const handleHearingToChange = (value) => {
    setHearingTo(value);
    setSelectedHearingDate("");
    setCurrentPage(1);
    setActionError("");
  };

  const handleClearFilters = () => {
    setSearch("");
    setStatus("All");
    setSelectedHearingDate("");
    setHearingFrom("");
    setHearingTo("");
    setCurrentPage(1);
    setActionError("");
  };

  const hasActiveFilters =
    Boolean(search.trim()) ||
    status !== "All" ||
    Boolean(selectedHearingDate) ||
    Boolean(hearingFrom) ||
    Boolean(hearingTo);

  /* ==========================================
     FILTER CASES
  ========================================== */

  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      const text = [
        item.caseNumber,
        item.caseId,
        item.caseType,
        item.clientName,
        item.mobile,
        item.email,
        item.advocateName,
        item.courtName,
        item.courtLocation,
        item.judgeName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = text.includes(
        debouncedSearch.trim().toLowerCase()
      );

      const matchesStatus =
        status === "All" || item.status === status;

      const hearingDate = getDateInputValue(
        item.nextHearingDate
      );

      const matchesSelectedDate =
        !selectedHearingDate ||
        hearingDate === selectedHearingDate;

      const matchesFrom =
        !hearingFrom ||
        (hearingDate && hearingDate >= hearingFrom);

      const matchesTo =
        !hearingTo ||
        (hearingDate && hearingDate <= hearingTo);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesSelectedDate &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [
    cases,
    debouncedSearch,
    status,
    selectedHearingDate,
    hearingFrom,
    hearingTo,
  ]);

  /* ==========================================
     STATUS TAB COUNTS
  ========================================== */

  const statusTabs = useMemo(() => {
    const allTabs = [
      { value: "All", label: "All Cases" },
      ...CASE_STATUSES.map((item) => ({
        value: item,
        label: item,
      })),
    ];

    return allTabs.map((tab) => ({
      ...tab,
      count:
        tab.value === "All"
          ? cases.length
          : cases.filter(
              (item) => item.status === tab.value
            ).length,
    }));
  }, [cases]);

  /* ==========================================
     PAGINATION DATA
  ========================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCases.length / pageSize)
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    filteredCases.length === 0
      ? 0
      : (safeCurrentPage - 1) * pageSize;

  const endIndex = Math.min(
    startIndex + pageSize,
    filteredCases.length
  );

  const paginatedCases = useMemo(() => {
    return filteredCases.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [filteredCases, startIndex, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    let start = Math.max(
      1,
      safeCurrentPage - Math.floor(maxVisible / 2)
    );

    let end = Math.min(
      totalPages,
      start + maxVisible - 1
    );

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let page = start; page <= end; page++) {
      pages.push(page);
    }

    return pages;
  };

  /* ==========================================
     DASHBOARD STATISTICS
  ========================================== */

  const stats = useMemo(() => {
    const active = cases.filter((item) =>
      ["Active", "New", "Pending", "On Hold"].includes(
        item.status
      )
    ).length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = cases.filter((item) => {
      if (!item.nextHearingDate) return false;

      const date = new Date(item.nextHearingDate);

      if (Number.isNaN(date.getTime())) return false;

      date.setHours(0, 0, 0, 0);

      return date >= today;
    }).length;

    const hearingRecords = cases.filter((item) =>
      getDateInputValue(item.nextHearingDate)
    ).length;

    return {
      total: cases.length,
      active,
      upcoming,
      hearingRecords,
    };
  }, [cases]);

  /* ==========================================
     HEARING EXPORT DATA
  ========================================== */

  const hearingCases = useMemo(() => {
    return filteredCases.filter((item) =>
      getDateInputValue(item.nextHearingDate)
    );
  }, [filteredCases]);

  /* ==========================================
     CSV EXPORT
  ========================================== */

  const handleExportHearingData = () => {
    try {
      setActionError("");

      if (!hearingCases.length) {
        setActionError(
          "No hearing records found for the selected filters."
        );
        return;
      }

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

      const rows = hearingCases.map((item) => [
        getDateInputValue(item.nextHearingDate),
        item.caseNumber,
        item.caseId,
        item.caseType,
        item.status,
        item.clientName,
        item.mobile,
        item.email,
        item.advocateName,
        item.courtName,
        item.courtLocation,
        item.judgeName,
        item.totalFees,
        item.notes,
      ]);

      const csvContent =
        "\uFEFF" +
        [headers, ...rows]
          .map((row) => row.map(escapeCsv).join(","))
          .join("\r\n");

      const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;

      const dateLabel = selectedHearingDate
        ? selectedHearingDate
        : `${hearingFrom || "all"}-to-${hearingTo || "all"}`;

      link.download = `hearing-report-${dateLabel}.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {
      console.error("Unable to export hearing data:", err);

      setActionError(
        "Unable to export hearing data. Please try again."
      );
    }
  };

  /* ==========================================
     ADD / UPDATE CASE
  ========================================== */

  const handleSave = async (data) => {
    try {
      setActionError("");

      let response;

      if (editingCase) {
        response = await editCase(
          editingCase._id || editingCase.id,
          data
        );
      } else {
        response = await addCase(data);
      }

      const savedCase =
        response?.data?.case ||
        response?.case ||
        response?.data ||
        response;

      await fetchCases();

      return savedCase;
    } catch (err) {
      console.error("Unable to save case:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to save case. Please try again.";

      setActionError(message);

      throw err;
    }
  };

  const handleAddCase = () => {
    setEditingCase(null);
    setActionError("");
    setShowForm(true);
  };

  const handleEditCase = (item) => {
    setEditingCase(item);
    setActionError("");
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCase(null);
    setActionError("");
  };

  /* ==========================================
     DELETE CASE
  ========================================== */

  const handleDelete = async () => {
    if (!deletingCase) return;

    try {
      setActionError("");

      const deletingId =
        deletingCase._id || deletingCase.id;

      await deleteCase(deletingId);

      setDeletingCase(null);

      if (
        viewingCase &&
        (viewingCase._id || viewingCase.id) === deletingId
      ) {
        setViewingCase(null);
      }

      if (
        documentsCase &&
        (documentsCase._id || documentsCase.id) === deletingId
      ) {
        setDocumentsCase(null);
      }

      await fetchCases();
    } catch (err) {
      console.error("Unable to delete case:", err);

      setActionError(
        err.response?.data?.message ||
          "Unable to delete this case."
      );
    }
  };

  /* ==========================================
     REFRESH CASES
  ========================================== */

  const handleRefresh = async () => {
    try {
      setActionError("");
      await fetchCases();
    } catch (err) {
      console.error("Unable to refresh cases:", err);

      setActionError(
        "Unable to refresh case records."
      );
    }
  };

  /* ==========================================
     UPDATE CASE DETAILS
  ========================================== */

  const handleCaseUpdated = async () => {
    await fetchCases();

    if (!viewingCase) return;

    const id = viewingCase._id || viewingCase.id;

    try {
      const module = await import(
        "../services/caseService"
      );

      const updated = await module.default.getById(id);

      setViewingCase(
        updated.case ||
        updated.data?.case ||
        updated.data ||
        updated
      );
    } catch (err) {
      console.error(
        "Unable to refresh case details:",
        err
      );
    }
  };

  /* ==========================================
     INITIAL LOADER
  ========================================== */

  if (loading && !cases.length) {
    return <Loader text="Loading cases..." />;
  }

  /* ==========================================
     PAGE UI
  ========================================== */

  return (
    <section className="page-section cases-page">

      {/* HEADER */}

      <div className="page-heading-row cases-page-header">
        <div>
          <p className="page-eyebrow">LEGAL RECORDS</p>

          <h1>Case Management</h1>

          <p className="page-description">
            Manage your firm's cases, clients, hearings and legal documents.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAddCase}
        >
          <Plus size={18} />
          Add New Case
        </button>
      </div>

      {/* ERROR */}

      {(error || actionError) && (
        <div className="alert alert-error">
          {actionError || error}
        </div>
      )}

      {/* STATISTICS */}

      <div className="cases-stats-grid">

        <article className="cases-stat-card">
          <div className="cases-stat-icon wine-icon">
            <BriefcaseBusiness size={21} />
          </div>

          <div>
            <span>Total Cases</span>
            <h2>{stats.total}</h2>
            <p>Registered legal cases</p>
          </div>
        </article>

        <article className="cases-stat-card">
          <div className="cases-stat-icon gold-icon">
            <FolderOpen size={21} />
          </div>

          <div>
            <span>Active Cases</span>
            <h2>{stats.active}</h2>
            <p>Currently in progress</p>
          </div>
        </article>

        <article className="cases-stat-card">
          <div className="cases-stat-icon green-icon">
            <CalendarDays size={21} />
          </div>

          <div>
            <span>Upcoming Hearings</span>
            <h2>{stats.upcoming}</h2>
            <p>Future scheduled hearings</p>
          </div>
        </article>

        <article className="cases-stat-card">
          <div className="cases-stat-icon rose-icon">
            <Files size={21} />
          </div>

          <div>
            <span>Hearing Records</span>
            <h2>{stats.hearingRecords}</h2>
            <p>Cases with hearing dates</p>
          </div>
        </article>

      </div>

      {/* CASE REGISTER */}

      <div className="panel case-register-panel">

        {/* REGISTER HEADER */}

        <div className="case-register-heading">
          <div>
            <p className="panel-eyebrow">LEGAL DATABASE</p>
            <h2>Case Register</h2>

            <p>
              Showing {filteredCases.length} of {cases.length} cases
            </p>
          </div>

          <div className="case-register-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleRefresh}
              disabled={loading}
            >
              <RefreshCw
                size={16}
                className={loading ? "refresh-spinning" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={16} />
              Filters
              <ChevronDown
                size={15}
                className={showFilters ? "filter-chevron-open" : ""}
              />
            </button>
          </div>
        </div>

        {/* FILTER SECTION */}

        {showFilters && (
          <div className="cases-filter-section">

            <div className="cases-filter-main">

              {/* SEARCH */}

              <label className="cases-search-box">
                <Search size={18} />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    handleSearchChange(e.target.value)
                  }
                  placeholder="Search by case number, client, court..."
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </label>

            </div>

            {/* HEARING FILTERS */}

            <div className="cases-hearing-filters">

              <div className="cases-filter-label">
                <CalendarDays size={17} />
                <span>Filter by Hearing Date</span>
              </div>

              <div className="cases-date-filter-grid">

                <label className="cases-date-field">
                  <span>Specific Date</span>

                  <input
                    type="date"
                    value={selectedHearingDate}
                    onChange={(e) =>
                      handleSelectedHearingDateChange(e.target.value)
                    }
                  />
                </label>

                <label className="cases-date-field">
                  <span>From Date</span>

                  <input
                    type="date"
                    value={hearingFrom}
                    max={hearingTo || undefined}
                    onChange={(e) =>
                      handleHearingFromChange(e.target.value)
                    }
                  />
                </label>

                <label className="cases-date-field">
                  <span>To Date</span>

                  <input
                    type="date"
                    value={hearingTo}
                    min={hearingFrom || undefined}
                    onChange={(e) =>
                      handleHearingToChange(e.target.value)
                    }
                  />
                </label>

              </div>

              {/* ACTIVE FILTERS */}

              {hasActiveFilters && (
                <div className="cases-active-filter-row">
                  <span>Filters applied</span>

                  <button
                    type="button"
                    onClick={handleClearFilters}
                  >
                    <RotateCcw size={14} />
                    Clear all filters
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

        {/* EXPORT SECTION */}

        <div className="cases-export-section">

          <div className="cases-export-info">
            <div className="cases-export-icon">
              <FileSpreadsheet size={20} />
            </div>

            <div>
              <strong>Hearing Report</strong>

              <span>
                {hearingCases.length} matching hearing records
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary hearing-export-btn"
            onClick={handleExportHearingData}
            disabled={!hearingCases.length}
          >
            <Download size={17} />
            Export Hearing Data
          </button>

        </div>

        {/* ACTIVE HEARING DATE INFO */}

        {(selectedHearingDate || hearingFrom || hearingTo) && (
          <div className="hearing-filter-info">
            <CalendarDays size={16} />

            <span>
              {selectedHearingDate
                ? `Hearings on ${selectedHearingDate}`
                : `Hearings from ${hearingFrom || "any date"} to ${hearingTo || "any date"}`}
            </span>

            <strong>
              {hearingCases.length} records found
            </strong>
          </div>
        )}

        {/* ALL CASES */}

        <div className="cases-table-heading">
          <div>
            <h3>All Cases</h3>
            <span>View and manage your legal records.</span>
          </div>
        </div>

        {/* STATUS TABS */}

        <div className="case-status-tabs">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={
                status === tab.value ? "active" : ""
              }
              onClick={() => handleStatusChange(tab.value)}
            >
              {tab.label}
              <span>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* TABLE */}

        <CaseTable
          cases={paginatedCases}
          onView={setViewingCase}
          onEdit={handleEditCase}
          onDelete={setDeletingCase}
          onViewDocuments={setDocumentsCase}
        />

        {/* NO RESULTS */}

        {!filteredCases.length && (
          <div className="cases-no-results">
            <Search size={28} />
            <h3>
              {cases.length
                ? "No matching cases found"
                : "No cases available"}
            </h3>

            <p>
              {cases.length
                ? "Try changing your search or filters."
                : "Add your first case to get started."}
            </p>

            {cases.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClearFilters}
              >
                Clear Filters
              </button>
            )}
          </div>
        )}

        {/* PAGINATION */}

        {filteredCases.length > 0 && (
          <div className="case-pagination">

            <div className="pagination-info">
              Showing <strong>{startIndex + 1}</strong> to{" "}
              <strong>{endIndex}</strong> of{" "}
              <strong>{filteredCases.length}</strong> cases
            </div>

            <div className="pagination-controls">

              <select
                className="pagination-size"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                aria-label="Rows per page"
              >
                <option value={5}>5 / page</option>
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
                <option value={100}>100 / page</option>
              </select>

              <button
                type="button"
                onClick={() => setCurrentPage(1)}
                disabled={safeCurrentPage === 1}
                aria-label="First page"
              >
                <ChevronsLeft size={16} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                disabled={safeCurrentPage === 1}
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>

              {getPageNumbers().map((page) => (
                <button
                  key={page}
                  type="button"
                  className={
                    safeCurrentPage === page ? "active" : ""
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                disabled={safeCurrentPage === totalPages}
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage(totalPages)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Last page"
              >
                <ChevronsRight size={16} />
              </button>

            </div>
          </div>
        )}

      </div>

      {/* ADD / EDIT CASE */}

      {showForm && (
        <CaseForm
          initialData={editingCase}
          onClose={handleCloseForm}
          onSubmit={handleSave}
        />
      )}

      {/* CASE DETAILS */}

      {viewingCase && (
        <CaseDetails
          item={viewingCase}
          onClose={() => setViewingCase(null)}
          onUpdated={handleCaseUpdated}
        />
      )}

      {/* CASE DOCUMENTS */}

      {documentsCase && (
        <div
          className="modal-overlay case-documents-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setDocumentsCase(null);
            }
          }}
        >
          <div
            className="modal-content case-documents-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-documents-title"
          >

            <div className="case-documents-modal-header">

              <div className="case-documents-modal-heading">
                <div className="case-documents-modal-icon">
                  <Files size={22} />
                </div>

                <div>
                  <h2 id="case-documents-title">
                    Case Documents
                  </h2>

                  <p>
                    Documents associated with this case
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="case-documents-close"
                onClick={() => setDocumentsCase(null)}
                aria-label="Close documents"
              >
                <X size={21} />
              </button>

            </div>

            {/* CASE INFORMATION */}

            <div className="case-documents-case-info">

              <div>
                <span>Case Number</span>
                <strong>
                  {documentsCase.caseNumber || "—"}
                </strong>
              </div>

              <div>
                <span>Reference ID</span>
                <strong>
                  {documentsCase.caseId || "—"}
                </strong>
              </div>

              <div>
                <span>Client</span>
                <strong>
                  {documentsCase.clientName || "—"}
                </strong>
              </div>

            </div>

            {/* DOCUMENTS */}

            <div className="case-documents-modal-body">
              <CaseDocuments
                key={documentsCase._id || documentsCase.id}
                caseId={
                  documentsCase._id || documentsCase.id
                }
              />
            </div>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}

      {deletingCase && (
        <ConfirmDialog
          title="Delete case"
          message={`Are you sure you want to delete case ${
            deletingCase.caseNumber ||
            deletingCase.caseId ||
            "this case"
          }? This action cannot be undone.`}
          onCancel={() => setDeletingCase(null)}
          onConfirm={handleDelete}
        />
      )}

    </section>
  );
}
