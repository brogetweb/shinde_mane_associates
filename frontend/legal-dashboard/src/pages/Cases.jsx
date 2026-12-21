// import { useMemo, useState } from "react";
// import { Plus, Search, SlidersHorizontal } from "lucide-react";

// import useCases from "../hooks/useCases";
// import useDebounce from "../hooks/useDebounce";
// import Loader from "../components/common/Loader";
// import CaseForm from "../components/cases/CaseForm";
// import CaseTable from "../components/cases/CaseTable";
// import CaseDetails from "../components/cases/CaseDetails";
// import ConfirmDialog from "../components/common/ConfirmDialog";
// import { CASE_STATUSES } from "../data/caseOptions";

// export default function Cases() {
//   const {
//     cases,
//     loading,
//     error,
//     fetchCases,
//     addCase,
//     editCase,
//     deleteCase
//   } = useCases();

//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All");
//   const [showForm, setShowForm] = useState(false);
//   const [editingCase, setEditingCase] = useState(null);
//   const [viewingCase, setViewingCase] = useState(null);
//   const [deletingCase, setDeletingCase] = useState(null);
//   const [actionError, setActionError] = useState("");

//   const debouncedSearch = useDebounce(search);

//   const filteredCases = useMemo(() => {
//     return cases.filter((item) => {
//       const text = [
//         item.caseNumber,
//         item.title,
//         item.clientName,
//         item.petitioner,
//         item.respondent,
//         item.court
//       ].join(" ").toLowerCase();

//       const matchesSearch = text.includes(debouncedSearch.toLowerCase());
//       const matchesStatus =
//         status === "All" || item.status === status;

//       return matchesSearch && matchesStatus;
//     });
//   }, [cases, debouncedSearch, status]);

//   const handleSave = async (data) => {
//     if (editingCase) {
//       await editCase(editingCase._id || editingCase.id, data);
//     } else {
//       await addCase(data);
//     }

//     setEditingCase(null);
//     setShowForm(false);
//   };

//   const handleDelete = async () => {
//     try {
//       await deleteCase(deletingCase._id || deletingCase.id);
//       setDeletingCase(null);
//       setActionError("");
//     } catch (err) {
//       setActionError(
//         err.response?.data?.message || "Unable to delete this case."
//       );
//     }
//   };

//   if (loading && !cases.length) {
//     return <Loader text="Loading cases..." />;
//   }

//   return (
//     <section className="page-section">
//       <div className="page-heading-row">
//         <div>
//           <p className="page-eyebrow">LEGAL RECORDS</p>
//           <h1>Case Management</h1>
//           <p className="page-description">
//             Maintain case records, parties, hearings and fees.
//           </p>
//         </div>

//         <button
//           className="btn btn-primary"
//           onClick={() => {
//             setEditingCase(null);
//             setShowForm(true);
//           }}
//         >
//           <Plus size={18} />
//           Add New Case
//         </button>
//       </div>

//       {(error || actionError) && (
//         <div className="alert alert-error">{actionError || error}</div>
//       )}

//       <div className="panel case-register-panel">
//         <div className="case-toolbar">
//           <div className="case-toolbar-title">
//             <h2>Case Register</h2>
//             <span>{filteredCases.length} records</span>
//           </div>

//           <div className="case-filters">
//             <label className="search-input">
//               <Search size={17} />
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search cases, clients..."
//               />
//             </label>

//             <label className="select-filter">
//               <SlidersHorizontal size={16} />
//               <select
//                 value={status}
//                 onChange={(e) => setStatus(e.target.value)}
//               >
//                 <option value="All">All Statuses</option>
//                 {CASE_STATUSES.map((item) => (
//                   <option key={item}>{item}</option>
//                 ))}
//               </select>
//             </label>

//             <button
//               className="btn btn-secondary"
//               onClick={() => fetchCases()}
//             >
//               Refresh
//             </button>
//           </div>
//         </div>

//         <CaseTable
//           cases={filteredCases}
//           onView={setViewingCase}
//           onEdit={(item) => {
//             setEditingCase(item);
//             setShowForm(true);
//           }}
//           onDelete={setDeletingCase}
//         />
//       </div>

//       {showForm && (
//         <CaseForm
//           initialData={editingCase}
//           onClose={() => {
//             setShowForm(false);
//             setEditingCase(null);
//           }}
//           onSubmit={handleSave}
//         />
//       )}

//       {viewingCase && (
//         <CaseDetails
//           item={viewingCase}
//           onClose={() => setViewingCase(null)}
//           onUpdated={async () => {
//             await fetchCases();
//             const id = viewingCase._id || viewingCase.id;
//             const updated = await import("../services/caseService").then(
//               (module) => module.default.getById(id)
//             );
//             setViewingCase(updated.case || updated);
//           }}
//         />
//       )}

//       {deletingCase && (
//         <ConfirmDialog
//           title="Delete case"
//           message={`Are you sure you want to delete case ${
//             deletingCase.caseNumber || deletingCase.title
//           }? This action cannot be undone.`}
//           onCancel={() => setDeletingCase(null)}
//           onConfirm={handleDelete}
//         />
//       )}
//     </section>
//   );
// }



// import { useMemo, useState } from "react";
// import {
//   Plus,
//   Search,
//   SlidersHorizontal,
//   X,
//   Files,
// } from "lucide-react";

// import useCases from "../hooks/useCases";
// import useDebounce from "../hooks/useDebounce";

// import Loader from "../components/common/Loader";
// import CaseForm from "../components/cases/CaseForm";
// import CaseTable from "../components/cases/CaseTable";
// import CaseDetails from "../components/cases/CaseDetails";
// import CaseDocuments from "../components/cases/CaseDocuments";

// import ConfirmDialog from "../components/common/ConfirmDialog";

// import { CASE_STATUSES } from "../data/caseOptions";

// export default function Cases() {
//   const {
//     cases,
//     loading,
//     error,
//     fetchCases,
//     addCase,
//     editCase,
//     deleteCase,
//   } = useCases();

//   // ==========================================
//   // SEARCH AND FILTERS
//   // ==========================================

//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All");

//   // ==========================================
//   // MODAL STATES
//   // ==========================================

//   const [showForm, setShowForm] = useState(false);
//   const [editingCase, setEditingCase] = useState(null);
//   const [viewingCase, setViewingCase] = useState(null);
//   const [documentsCase, setDocumentsCase] = useState(null);
//   const [deletingCase, setDeletingCase] = useState(null);

//   // ==========================================
//   // ERROR HANDLING
//   // ==========================================

//   const [actionError, setActionError] = useState("");

//   const debouncedSearch = useDebounce(search);

//   // ==========================================
//   // FILTER CASES
//   // ==========================================

//   const filteredCases = useMemo(() => {
//     return cases.filter((item) => {
//       const text = [
//         item.caseNumber,
//         item.caseId,
//         item.caseType,
//         item.clientName,
//         item.mobile,
//         item.email,
//         item.advocateName,
//         item.courtName,
//         item.courtLocation,
//         item.judgeName,
//       ]
//         .filter(Boolean)
//         .join(" ")
//         .toLowerCase();

//       const matchesSearch = text.includes(
//         debouncedSearch.trim().toLowerCase()
//       );

//       const matchesStatus =
//         status === "All" || item.status === status;

//       return matchesSearch && matchesStatus;
//     });
//   }, [cases, debouncedSearch, status]);

//   // ==========================================
//   // ADD OR UPDATE CASE
//   // ==========================================

//   const handleSave = async (data) => {
//     try {
//       setActionError("");

//       let response;

//       if (editingCase) {
//         response = await editCase(
//           editingCase._id || editingCase.id,
//           data
//         );
//       } else {
//         response = await addCase(data);
//       }

//       // Extract saved case from common API response formats.
//       const savedCase =
//         response?.data?.case ||
//         response?.case ||
//         response?.data ||
//         response;

//       // Ensure the case list is refreshed.
//       await fetchCases();

//       // Return saved case to CaseForm.
//       // CaseForm uses its MongoDB _id to upload documents.
//       return savedCase;
//     } catch (err) {
//       console.error("Unable to save case:", err);

//       const message =
//         err.response?.data?.message ||
//         err.message ||
//         "Unable to save case. Please try again.";

//       setActionError(message);

//       // Important: propagate error to CaseForm.
//       throw err;
//     }
//   };

//   // ==========================================
//   // OPEN ADD CASE FORM
//   // ==========================================

//   const handleAddCase = () => {
//     setEditingCase(null);
//     setActionError("");
//     setShowForm(true);
//   };

//   // ==========================================
//   // OPEN EDIT CASE FORM
//   // ==========================================

//   const handleEditCase = (item) => {
//     setEditingCase(item);
//     setActionError("");
//     setShowForm(true);
//   };

//   // ==========================================
//   // CLOSE CASE FORM
//   // ==========================================

//   const handleCloseForm = () => {
//     setShowForm(false);
//     setEditingCase(null);
//     setActionError("");
//   };

//   // ==========================================
//   // DELETE CASE
//   // ==========================================

//   const handleDelete = async () => {
//     if (!deletingCase) return;

//     try {
//       setActionError("");

//       const deletingId =
//         deletingCase._id || deletingCase.id;

//       await deleteCase(deletingId);

//       setDeletingCase(null);

//       if (
//         viewingCase &&
//         (viewingCase._id || viewingCase.id) === deletingId
//       ) {
//         setViewingCase(null);
//       }

//       if (
//         documentsCase &&
//         (documentsCase._id || documentsCase.id) === deletingId
//       ) {
//         setDocumentsCase(null);
//       }

//       await fetchCases();
//     } catch (err) {
//       console.error("Unable to delete case:", err);

//       setActionError(
//         err.response?.data?.message ||
//           "Unable to delete this case."
//       );
//     }
//   };

//   // ==========================================
//   // REFRESH CASES
//   // ==========================================

//   const handleRefresh = async () => {
//     try {
//       setActionError("");
//       await fetchCases();
//     } catch (err) {
//       console.error("Unable to refresh cases:", err);

//       setActionError(
//         "Unable to refresh case records."
//       );
//     }
//   };

//   // ==========================================
//   // REFRESH SELECTED CASE DETAILS
//   // ==========================================

//   const handleCaseUpdated = async () => {
//     await fetchCases();

//     if (!viewingCase) return;

//     const id = viewingCase._id || viewingCase.id;

//     try {
//       const module = await import(
//         "../services/caseService"
//       );

//       const updated = await module.default.getById(id);

//       setViewingCase(
//         updated.case ||
//         updated.data?.case ||
//         updated.data ||
//         updated
//       );
//     } catch (err) {
//       console.error(
//         "Unable to refresh case details:",
//         err
//       );
//     }
//   };

//   // ==========================================
//   // INITIAL LOADER
//   // ==========================================

//   if (loading && !cases.length) {
//     return <Loader text="Loading cases..." />;
//   }

//   // ==========================================
//   // PAGE UI
//   // ==========================================

//   return (
//     <section className="page-section">

//       {/* ======================================
//           PAGE HEADER
//       ====================================== */}

//       <div className="page-heading-row">
//         <div>
//           <p className="page-eyebrow">
//             LEGAL RECORDS
//           </p>

//           <h1>Case Management</h1>

//           <p className="page-description">
//             Maintain case records, parties, hearings and fees.
//           </p>
//         </div>

//         <button
//           type="button"
//           className="btn btn-primary"
//           onClick={handleAddCase}
//         >
//           <Plus size={18} />
//           Add New Case
//         </button>
//       </div>

//       {/* ======================================
//           ERROR MESSAGE
//       ====================================== */}

//       {(error || actionError) && (
//         <div className="alert alert-error">
//           {actionError || error}
//         </div>
//       )}

//       {/* ======================================
//           CASE REGISTER
//       ====================================== */}

//       <div className="panel case-register-panel">

//         {/* TOOLBAR */}

//         <div className="case-toolbar">

//           <div className="case-toolbar-title">
//             <h2>Case Register</h2>

//             <span>
//               {filteredCases.length} records
//             </span>
//           </div>

//           <div className="case-filters">

//             {/* SEARCH */}

//             <label className="search-input">
//               <Search size={17} />

//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) =>
//                   setSearch(e.target.value)
//                 }
//                 placeholder="Search cases, clients..."
//               />
//             </label>

//             {/* STATUS FILTER */}

//             <label className="select-filter">
//               <SlidersHorizontal size={16} />

//               <select
//                 value={status}
//                 onChange={(e) =>
//                   setStatus(e.target.value)
//                 }
//               >
//                 <option value="All">
//                   All Statuses
//                 </option>

//                 {CASE_STATUSES.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </label>

//             {/* REFRESH */}

//             <button
//               type="button"
//               className="btn btn-secondary"
//               onClick={handleRefresh}
//               disabled={loading}
//             >
//               {loading ? "Refreshing..." : "Refresh"}
//             </button>

//           </div>
//         </div>

//         {/* CASE TABLE */}

//         <CaseTable
//           cases={filteredCases}
//           onView={setViewingCase}
//           onEdit={handleEditCase}
//           onDelete={setDeletingCase}
//           onViewDocuments={setDocumentsCase}
//         />

//       </div>

//       {/* ======================================
//           ADD / EDIT CASE MODAL
//       ====================================== */}

//       {showForm && (
//         <CaseForm
//           initialData={editingCase}
//           onClose={handleCloseForm}
//           onSubmit={handleSave}
//         />
//       )}

//       {/* ======================================
//           CASE DETAILS MODAL
//       ====================================== */}

//       {viewingCase && (
//         <CaseDetails
//           item={viewingCase}
//           onClose={() => setViewingCase(null)}
//           onUpdated={handleCaseUpdated}
//         />
//       )}

//       {/* ======================================
//           CASE DOCUMENTS MODAL
//       ====================================== */}

//       {documentsCase && (
//         <div
//           className="modal-overlay case-documents-overlay"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) {
//               setDocumentsCase(null);
//             }
//           }}
//         >
//           <div
//             className="modal-content case-documents-modal"
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="case-documents-title"
//           >

//             {/* DOCUMENT MODAL HEADER */}

//             <div className="case-documents-modal-header">

//               <div className="case-documents-modal-heading">
//                 <div className="case-documents-modal-icon">
//                   <Files size={22} />
//                 </div>

//                 <div>
//                   <h2 id="case-documents-title">
//                     Case Documents
//                   </h2>

//                   <p>
//                     Documents associated with this case
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 className="case-documents-close"
//                 onClick={() => setDocumentsCase(null)}
//                 aria-label="Close documents"
//               >
//                 <X size={21} />
//               </button>

//             </div>

//             {/* SELECTED CASE INFORMATION */}

//             <div className="case-documents-case-info">

//               <div>
//                 <span>Case Number</span>

//                 <strong>
//                   {documentsCase.caseNumber || "—"}
//                 </strong>
//               </div>

//               <div>
//                 <span>Reference ID</span>

//                 <strong>
//                   {documentsCase.caseId || "—"}
//                 </strong>
//               </div>

//               <div>
//                 <span>Client</span>

//                 <strong>
//                   {documentsCase.clientName || "—"}
//                 </strong>
//               </div>

//             </div>

//             {/* DOCUMENT LIST */}

//             <div className="case-documents-modal-body">
//               <CaseDocuments
//                 key={documentsCase._id || documentsCase.id}
//                 caseId={
//                   documentsCase._id || documentsCase.id
//                 }
//               />
//             </div>

//           </div>
//         </div>
//       )}

//       {/* ======================================
//           DELETE CONFIRMATION
//       ====================================== */}

//       {deletingCase && (
//         <ConfirmDialog
//           title="Delete case"
//           message={`Are you sure you want to delete case ${
//             deletingCase.caseNumber ||
//             deletingCase.caseId ||
//             "this case"
//           }? This action cannot be undone.`}
//           onCancel={() => setDeletingCase(null)}
//           onConfirm={handleDelete}
//         />
//       )}

//     </section>
//   );
// }


import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  X,
  Files,
  Download,
  CalendarDays,
  RotateCcw,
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
   DATE HELPER
===================================================== */

const getDateInputValue = (value) => {
  if (!value) return "";

  // Preserve YYYY-MM-DD values without timezone conversion.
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

/* =====================================================
   CSV HELPER
===================================================== */

const escapeCsv = (value) => {
  let text =
    value === null || value === undefined
      ? ""
      : String(value);

  // Prevent spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

/* =====================================================
   CASE MANAGEMENT PAGE
===================================================== */

export default function Cases() {
  const {
    cases,
    loading,
    error,
    fetchCases,
    addCase,
    editCase,
    deleteCase,
  } = useCases();

  // ==========================================
  // SEARCH AND FILTER STATES
  // ==========================================

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  // Single hearing date calendar
  const [selectedHearingDate, setSelectedHearingDate] =
    useState("");

  // Date range filters
  const [hearingFrom, setHearingFrom] = useState("");
  const [hearingTo, setHearingTo] = useState("");

  // ==========================================
  // MODAL STATES
  // ==========================================

  const [showForm, setShowForm] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [viewingCase, setViewingCase] = useState(null);
  const [documentsCase, setDocumentsCase] = useState(null);
  const [deletingCase, setDeletingCase] = useState(null);

  // ==========================================
  // ERROR HANDLING
  // ==========================================

  const [actionError, setActionError] = useState("");

  const debouncedSearch = useDebounce(search);

  // ==========================================
  // SINGLE HEARING DATE CHANGE
  // ==========================================

  const handleSelectedHearingDateChange = (value) => {
    setSelectedHearingDate(value);

    // Single-date selection takes priority over date range.
    setHearingFrom("");
    setHearingTo("");

    setActionError("");
  };

  // ==========================================
  // DATE RANGE CHANGE
  // ==========================================

  const handleHearingFromChange = (value) => {
    setHearingFrom(value);

    // Clear single date when using date range.
    setSelectedHearingDate("");

    setActionError("");
  };

  const handleHearingToChange = (value) => {
    setHearingTo(value);

    // Clear single date when using date range.
    setSelectedHearingDate("");

    setActionError("");
  };

  // ==========================================
  // CLEAR ALL FILTERS
  // ==========================================

  const handleClearFilters = () => {
    setSearch("");
    setStatus("All");
    setSelectedHearingDate("");
    setHearingFrom("");
    setHearingTo("");
    setActionError("");
  };

  // ==========================================
  // FILTER CASES
  // ==========================================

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

      // Single selected hearing date
      const matchesSelectedDate =
        !selectedHearingDate ||
        hearingDate === selectedHearingDate;

      // Date range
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

  // ==========================================
  // HEARING RECORD COUNT
  // ==========================================

  const hearingRecordsCount = filteredCases.filter(
    (item) => getDateInputValue(item.nextHearingDate)
  ).length;

  // ==========================================
  // EXPORT HEARING DATA
  // ==========================================

  const handleExportHearingData = () => {
    try {
      setActionError("");

      const hearingCases = filteredCases.filter((item) =>
        getDateInputValue(item.nextHearingDate)
      );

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

      const dateLabel = selectedHearingDate
        ? selectedHearingDate
        : `${hearingFrom || "all"}-to-${hearingTo || "all"}`;

      link.download = `hearing-report-${dateLabel}.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Unable to export hearing data:", err);

      setActionError(
        "Unable to export hearing data. Please try again."
      );
    }
  };

  // ==========================================
  // ADD OR UPDATE CASE
  // ==========================================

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

  // ==========================================
  // OPEN ADD CASE FORM
  // ==========================================

  const handleAddCase = () => {
    setEditingCase(null);
    setActionError("");
    setShowForm(true);
  };

  // ==========================================
  // OPEN EDIT CASE FORM
  // ==========================================

  const handleEditCase = (item) => {
    setEditingCase(item);
    setActionError("");
    setShowForm(true);
  };

  // ==========================================
  // CLOSE CASE FORM
  // ==========================================

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCase(null);
    setActionError("");
  };

  // ==========================================
  // DELETE CASE
  // ==========================================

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

  // ==========================================
  // REFRESH CASES
  // ==========================================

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

  // ==========================================
  // REFRESH SELECTED CASE DETAILS
  // ==========================================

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

  // ==========================================
  // INITIAL LOADER
  // ==========================================

  if (loading && !cases.length) {
    return <Loader text="Loading cases..." />;
  }

  // ==========================================
  // PAGE UI
  // ==========================================

  return (
    <section className="page-section">

      {/* PAGE HEADER */}

      <div className="page-heading-row">
        <div>
          <p className="page-eyebrow">
            LEGAL RECORDS
          </p>

          <h1>Case Management</h1>

          <p className="page-description">
            Maintain case records, parties, hearings and fees.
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

      {/* ERROR MESSAGE */}

      {(error || actionError) && (
        <div className="alert alert-error">
          {actionError || error}
        </div>
      )}

      {/* CASE REGISTER */}

      <div className="panel case-register-panel">

        {/* TOOLBAR */}

        <div className="case-toolbar">

          <div className="case-toolbar-title">
            <h2>Case Register</h2>

            <span>
              {filteredCases.length} records
            </span>

            <span className="hearing-record-count">
              {hearingRecordsCount} hearing records
            </span>
          </div>

          <div className="case-filters">

            {/* SEARCH */}

            <label className="search-input">
              <Search size={17} />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search cases, clients..."
              />
            </label>

            {/* STATUS FILTER */}

            <label className="select-filter">
              <SlidersHorizontal size={16} />

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
              >
                <option value="All">
                  All Statuses
                </option>

                {CASE_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            {/* SINGLE HEARING DATE CALENDAR */}

            <label className="hearing-date-input single-hearing-date">
              <span>
                <CalendarDays size={15} />
                Select Hearing Date
              </span>

              <input
                type="date"
                value={selectedHearingDate}
                onChange={(e) =>
                  handleSelectedHearingDateChange(
                    e.target.value
                  )
                }
              />
            </label>

            {/* DATE RANGE FILTERS */}

            <div className="hearing-date-filters">

              <label className="hearing-date-input">
                <span>
                  <CalendarDays size={15} />
                  From Date
                </span>

                <input
                  type="date"
                  value={hearingFrom}
                  max={hearingTo || undefined}
                  onChange={(e) =>
                    handleHearingFromChange(e.target.value)
                  }
                />
              </label>

              <label className="hearing-date-input">
                <span>
                  <CalendarDays size={15} />
                  To Date
                </span>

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

            {/* EXPORT */}

            <button
              type="button"
              className="btn btn-primary hearing-export-btn"
              onClick={handleExportHearingData}
              disabled={hearingRecordsCount === 0}
            >
              <Download size={17} />
              Export Data
            </button>

            {/* CLEAR FILTERS */}

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilters}
            >
              <RotateCcw size={16} />
              Clear Filters
            </button>

            {/* REFRESH */}

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleRefresh}
              disabled={loading}
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>

          </div>
        </div>

        {/* ACTIVE FILTER INFORMATION */}

        {(selectedHearingDate || hearingFrom || hearingTo) && (
          <div className="hearing-filter-info">
            <CalendarDays size={16} />

            <span>
              {selectedHearingDate
                ? `Showing hearings on ${selectedHearingDate}`
                : `Showing hearings from ${hearingFrom || "any date"} to ${hearingTo || "any date"}`}
            </span>

            <strong>
              {hearingRecordsCount} records found
            </strong>
          </div>
        )}

        {/* CASE TABLE */}

        <CaseTable
          cases={filteredCases}
          onView={setViewingCase}
          onEdit={handleEditCase}
          onDelete={setDeletingCase}
          onViewDocuments={setDocumentsCase}
        />

      </div>

      {/* ADD / EDIT CASE MODAL */}

      {showForm && (
        <CaseForm
          initialData={editingCase}
          onClose={handleCloseForm}
          onSubmit={handleSave}
        />
      )}

      {/* CASE DETAILS MODAL */}

      {viewingCase && (
        <CaseDetails
          item={viewingCase}
          onClose={() => setViewingCase(null)}
          onUpdated={handleCaseUpdated}
        />
      )}

      {/* CASE DOCUMENTS MODAL */}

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

            {/* SELECTED CASE INFORMATION */}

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

            {/* DOCUMENT LIST */}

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
