
// import { useRef, useState } from "react";
// import {
//   Upload,
//   FileText,
//   Download,
//   Trash2,
//   Search,
//   FolderOpen,
//   Eye,
// } from "lucide-react";

// import useDocuments from "../hooks/useDocuments";
// import useCases from "../hooks/useCases";

// import documentService from "../services/documentService";
// import API from "../services/api";

// import Loader from "../components/common/Loader";
// import ConfirmDialog from "../components/common/ConfirmDialog";

// import { DOCUMENT_CATEGORIES } from "../data/caseOptions";
// import { formatDate } from "../utils/formatDate";


// export default function Documents() {
//   const {
//     documents,
//     loading,
//     error,
//     fetchDocuments,
//   } = useDocuments();

//   const {
//     cases,
//     loading: casesLoading,
//   } = useCases();

//   const fileRef = useRef(null);

//   // Search and filters
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");

//   // Upload states
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [uploadCategory, setUploadCategory] = useState("Other");
//   const [caseId, setCaseId] = useState("");

//   const [uploading, setUploading] = useState(false);

//   // Notifications
//   const [message, setMessage] = useState("");
//   const [messageType, setMessageType] = useState("info");

//   // Delete confirmation
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   // ==========================================
//   // FILTER DOCUMENTS
//   // ==========================================

//   const filteredDocuments = documents.filter((doc) => {
//     const name =
//       doc.originalName ||
//       doc.fileName ||
//       doc.name ||
//       "";

//     const matchesSearch = name
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesCategory =
//       category === "All" || doc.category === category;

//     return matchesSearch && matchesCategory;
//   });

//   // ==========================================
//   // SELECT FILE
//   // ==========================================

//   const handleFileSelect = (file) => {
//     if (!file) return;

//     setSelectedFile(file);
//     setMessage("");
//   };

//   // ==========================================
//   // UPLOAD DOCUMENT
//   // ==========================================

//   const handleUpload = async (event) => {
//     event.preventDefault();

//     if (!selectedFile) {
//       setMessageType("error");
//       setMessage("Please choose a file first.");
//       return;
//     }

//     try {
//       setUploading(true);
//       setMessage("");

//       const uploadData = {
//         category: uploadCategory,
//         description: "",
//       };

//       // Associate with MongoDB case ID
//       if (caseId) {
//         uploadData.caseId = caseId;
//       }

//       const response = await documentService.upload(
//         selectedFile,
//         uploadData
//       );

//       console.log("Document uploaded:", response);

//       setSelectedFile(null);
//       setCaseId("");
//       setUploadCategory("Other");

//       if (fileRef.current) {
//         fileRef.current.value = "";
//       }

//       setMessageType("success");
//       setMessage("Document uploaded successfully.");

//       await fetchDocuments();
//     } catch (err) {
//       console.error(
//         "Document upload failed:",
//         err.response?.data || err
//       );

//       setMessageType("error");
//       setMessage(
//         err.response?.data?.message ||
//           "Document upload failed."
//       );
//     } finally {
//       setUploading(false);
//     }
//   };

//   // ==========================================
//   // VIEW DOCUMENT
//   // ==========================================

//   const handleViewDocument = async (doc) => {
//     const id = doc._id || doc.id;

//     // Open tab immediately to avoid popup blocking
//     const previewWindow = window.open("", "_blank");

//     if (!previewWindow) {
//       setMessageType("error");
//       setMessage(
//         "Please allow pop-ups in your browser to view documents."
//       );
//       return;
//     }

//     try {
//       previewWindow.document.title = "Loading document";

//       previewWindow.document.body.innerHTML = `
//         <div style="
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           min-height:80vh;
//           font-family:Arial,sans-serif;
//           color:#702c3b;
//         ">
//           Loading document...
//         </div>
//       `;

//       const response = await API.get(
//         `/documents/${id}/download`,
//         {
//           responseType: "blob",
//         }
//       );

//       const contentType =
//         response.headers?.["content-type"] ||
//         doc.mimeType ||
//         "application/octet-stream";

//       const blob = new Blob([response.data], {
//         type: contentType,
//       });

//       const fileURL = window.URL.createObjectURL(blob);

//       previewWindow.location.href = fileURL;

//       // Keep the object URL alive while the preview tab is open.
//       previewWindow.addEventListener(
//         "unload",
//         () => {
//           window.URL.revokeObjectURL(fileURL);
//         },
//         { once: true }
//       );
//     } catch (err) {
//       console.error("Document preview failed:", err);

//       previewWindow.close();

//       setMessageType("error");
//       setMessage(
//         err.response?.data?.message ||
//           "Unable to view this document."
//       );
//     }
//   };

//   // ==========================================
//   // DOWNLOAD DOCUMENT
//   // ==========================================

//   const handleDownload = async (doc) => {
//     try {
//       const id = doc._id || doc.id;

//       const name =
//         doc.originalName ||
//         doc.fileName ||
//         doc.name ||
//         "document";

//       await documentService.download(id, name);
//     } catch (err) {
//       console.error("Download failed:", err);

//       setMessageType("error");
//       setMessage("Unable to download this document.");
//     }
//   };

//   // ==========================================
//   // DELETE DOCUMENT
//   // ==========================================

//   const handleDelete = async () => {
//     if (!deleteTarget) return;

//     try {
//       setDeleting(true);

//       await documentService.remove(
//         deleteTarget._id || deleteTarget.id
//       );

//       setDeleteTarget(null);

//       setMessageType("success");
//       setMessage("Document deleted successfully.");

//       await fetchDocuments();
//     } catch (err) {
//       console.error("Delete failed:", err);

//       setMessageType("error");
//       setMessage(
//         err.response?.data?.message ||
//           "Unable to delete document."
//       );
//     } finally {
//       setDeleting(false);
//     }
//   };

//   // ==========================================
//   // INITIAL LOADER
//   // ==========================================

//   if (loading && !documents.length) {
//     return <Loader text="Loading document vault..." />;
//   }

//   // ==========================================
//   // PAGE UI
//   // ==========================================

//   return (
//     <section className="page-section">

//       {/* PAGE HEADER */}

//       <div className="page-heading-row">
//         <div>
//           <p className="page-eyebrow">
//             FIRM ARCHIVE
//           </p>

//           <h1>Document Vault</h1>

//           <p className="page-description">
//             Store and organise case files and legal documents.
//           </p>
//         </div>

//         <button
//           type="button"
//           className="btn btn-primary"
//           onClick={() => fileRef.current?.click()}
//         >
//           <Upload size={18} />
//           Choose Document
//         </button>
//       </div>

//       {/* NOTIFICATIONS */}

//       {(message || error) && (
//         <div
//           className={`alert ${
//             messageType === "error" || error
//               ? "alert-error"
//               : "alert-info"
//           }`}
//         >
//           {message || error}
//         </div>
//       )}

//       <div className="document-layout">

//         {/* ======================================
//             UPLOAD PANEL
//         ====================================== */}

//         <article className="panel upload-panel">

//           <div className="panel-heading">
//             <div>
//               <p className="panel-eyebrow">
//                 ADD TO ARCHIVE
//               </p>

//               <h2>Upload Document</h2>
//             </div>

//             <Upload size={20} />
//           </div>

//           <form onSubmit={handleUpload}>

//             {/* FILE DROPZONE */}

//             <div
//               className="upload-dropzone"
//               onClick={() => fileRef.current?.click()}
//               onDragOver={(e) => e.preventDefault()}
//               onDrop={(e) => {
//                 e.preventDefault();
//                 handleFileSelect(e.dataTransfer.files?.[0]);
//               }}
//             >
//               <div className="upload-icon">
//                 <FolderOpen size={27} />
//               </div>

//               <strong>
//                 {selectedFile
//                   ? selectedFile.name
//                   : "Choose a file to upload"}
//               </strong>

//               <span>
//                 PDF, DOC, DOCX, JPG or PNG
//               </span>

//               <input
//                 ref={fileRef}
//                 type="file"
//                 hidden
//                 accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
//                 onChange={(e) =>
//                   handleFileSelect(e.target.files?.[0])
//                 }
//               />
//             </div>

//             {/* SELECTED FILE */}

//             {selectedFile && (
//               <div className="selected-upload-file">
//                 <FileText size={19} />

//                 <span title={selectedFile.name}>
//                   {selectedFile.name}
//                 </span>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSelectedFile(null);

//                     if (fileRef.current) {
//                       fileRef.current.value = "";
//                     }
//                   }}
//                   disabled={uploading}
//                   aria-label="Remove selected file"
//                 >
//                   ×
//                 </button>
//               </div>
//             )}

//             {/* CATEGORY */}

//             <label className="form-field">
//               Document Category

//               <select
//                 value={uploadCategory}
//                 onChange={(e) =>
//                   setUploadCategory(e.target.value)
//                 }
//               >
//                 {DOCUMENT_CATEGORIES.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </label>

//             {/* CASE SELECTION */}

//             <label className="form-field">
//               Related Case

//               <select
//                 value={caseId}
//                 onChange={(e) =>
//                   setCaseId(e.target.value)
//                 }
//                 disabled={casesLoading}
//               >
//                 <option value="">
//                   General Document (No Case)
//                 </option>

//                 {cases.map((item) => (
//                   <option
//                     key={item._id}
//                     value={item._id}
//                   >
//                     {item.caseNumber || "No case number"}
//                     {" - "}
//                     {item.clientName || "Unknown client"}
//                   </option>
//                 ))}
//               </select>

//               <small>
//                 Select a case to make this document visible
//                 in that case's Documents section.
//               </small>
//             </label>

//             {/* UPLOAD BUTTON */}

//             <button
//               type="submit"
//               className="btn btn-primary upload-submit"
//               disabled={uploading || casesLoading}
//             >
//               {uploading
//                 ? "Uploading..."
//                 : "Upload to Vault"}
//             </button>

//           </form>
//         </article>

//         {/* ======================================
//             DOCUMENT LIST
//         ====================================== */}

//         <article className="panel document-list-panel">

//           <div className="document-list-heading">
//             <div>
//               <p className="panel-eyebrow">
//                 YOUR FILES
//               </p>

//               <h2>Stored Documents</h2>
//             </div>

//             <span className="panel-tag">
//               {documents.length} files
//             </span>
//           </div>

//           {/* FILTERS */}

//           <div className="document-filters">

//             <label className="search-input">
//               <Search size={17} />

//               <input
//                 value={search}
//                 onChange={(e) =>
//                   setSearch(e.target.value)
//                 }
//                 placeholder="Search documents..."
//               />
//             </label>

//             <select
//               value={category}
//               onChange={(e) =>
//                 setCategory(e.target.value)
//               }
//             >
//               <option value="All">
//                 All Categories
//               </option>

//               {DOCUMENT_CATEGORIES.map((item) => (
//                 <option key={item} value={item}>
//                   {item}
//                 </option>
//               ))}
//             </select>

//           </div>

//           {/* DOCUMENT ROWS */}

//           <div className="document-list">

//             {filteredDocuments.length > 0 ? (
//               filteredDocuments.map((doc) => {
//                 const id = doc._id || doc.id;

//                 const linkedCase =
//                   typeof doc.caseId === "object" &&
//                   doc.caseId !== null
//                     ? doc.caseId
//                     : cases.find(
//                         (item) => item._id === doc.caseId
//                       );

//                 return (
//                   <div
//                     className="document-row"
//                     key={id}
//                   >

//                     {/* FILE ICON */}

//                     <div className="document-file-icon">
//                       <FileText size={22} />
//                     </div>

//                     {/* FILE INFORMATION */}

//                     <div className="document-file-info">
//                       <strong>
//                         {doc.originalName ||
//                           doc.fileName ||
//                           doc.name ||
//                           "Unnamed document"}
//                       </strong>

//                       <span>
//                         {doc.category || "Uncategorised"}
//                         {" · "}
//                         {formatDate(
//                           doc.createdAt || doc.uploadedAt
//                         )}
//                       </span>

//                       <small>
//                         {linkedCase
//                           ? `Case: ${
//                               linkedCase.caseNumber ||
//                               linkedCase.caseId ||
//                               linkedCase.clientName
//                             }`
//                           : "General Document (Not linked to a case)"}
//                       </small>
//                     </div>

//                     {/* DOCUMENT ACTIONS */}

//                     <div className="document-actions">

//                       {/* VIEW */}

//                       <button
//                         type="button"
//                         className="icon-btn view-icon"
//                         title="View Document"
//                         aria-label="View document"
//                         onClick={() =>
//                           handleViewDocument(doc)
//                         }
//                       >
//                         <Eye size={17} />
//                       </button>

//                       {/* DOWNLOAD */}

//                       <button
//                         type="button"
//                         className="icon-btn"
//                         title="Download Document"
//                         aria-label="Download document"
//                         onClick={() =>
//                           handleDownload(doc)
//                         }
//                       >
//                         <Download size={17} />
//                       </button>

//                       {/* DELETE */}

//                       <button
//                         type="button"
//                         className="icon-btn danger-icon"
//                         title="Delete Document"
//                         aria-label="Delete document"
//                         onClick={() =>
//                           setDeleteTarget(doc)
//                         }
//                       >
//                         <Trash2 size={17} />
//                       </button>

//                     </div>
//                   </div>
//                 );
//               })
//             ) : (
//               <div className="empty-state">
//                 <FileText size={30} />

//                 <h3>No documents found</h3>

//                 <p>
//                   Upload your first document to get started.
//                 </p>
//               </div>
//             )}

//           </div>
//         </article>
//       </div>

//       {/* ======================================
//           DELETE CONFIRMATION
//       ====================================== */}

//       {deleteTarget && (
//         <ConfirmDialog
//           title="Delete document"
//           message={`Are you sure you want to permanently delete ${
//             deleteTarget.originalName || "this document"
//           }?`}
//           onCancel={() => setDeleteTarget(null)}
//           onConfirm={handleDelete}
//           loading={deleting}
//         />
//       )}

//     </section>
//   );
// }



import { useRef, useState, useEffect } from "react";
import {
  Upload,
  FileText,
  Download,
  Trash2,
  Search,
  FolderOpen,
  Eye,
  X,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import mammoth from "mammoth";
import DOMPurify from "dompurify";

import useDocuments from "../hooks/useDocuments";
import useCases from "../hooks/useCases";

import documentService from "../services/documentService";
import API from "../services/api";

import Loader from "../components/common/Loader";
import ConfirmDialog from "../components/common/ConfirmDialog";

import { DOCUMENT_CATEGORIES } from "../data/caseOptions";
import { formatDate } from "../utils/formatDate";

export default function Documents() {
  const {
    documents,
    loading,
    error,
    fetchDocuments,
  } = useDocuments();

  const {
    cases,
    loading: casesLoading,
  } = useCases();

  const fileRef = useRef(null);

  // Search and filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Upload states
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadCategory, setUploadCategory] = useState("Other");
  const [caseId, setCaseId] = useState("");
  const [uploading, setUploading] = useState(false);

  // Notifications
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Document preview
  const [previewDocument, setPreviewDocument] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewHtml, setPreviewHtml] = useState("");

  // ==========================================
  // FILTER DOCUMENTS
  // ==========================================

  const filteredDocuments = documents.filter((doc) => {
    const name =
      doc.originalName ||
      doc.fileName ||
      doc.name ||
      "";

    const matchesSearch = name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || doc.category === category;

    return matchesSearch && matchesCategory;
  });

  // ==========================================
  // SELECT FILE
  // ==========================================

  const handleFileSelect = (file) => {
    if (!file) return;

    setSelectedFile(file);
    setMessage("");
  };

  // ==========================================
  // UPLOAD DOCUMENT
  // ==========================================

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setMessageType("error");
      setMessage("Please choose a file first.");
      return;
    }

    try {
      setUploading(true);
      setMessage("");

      const uploadData = {
        category: uploadCategory,
        description: "",
      };

      if (caseId) {
        uploadData.caseId = caseId;
      }

      const response = await documentService.upload(
        selectedFile,
        uploadData
      );

      console.log("Document uploaded:", response);

      setSelectedFile(null);
      setCaseId("");
      setUploadCategory("Other");

      if (fileRef.current) {
        fileRef.current.value = "";
      }

      setMessageType("success");
      setMessage("Document uploaded successfully.");

      await fetchDocuments();
    } catch (err) {
      console.error(
        "Document upload failed:",
        err.response?.data || err
      );

      setMessageType("error");
      setMessage(
        err.response?.data?.message ||
          "Document upload failed."
      );
    } finally {
      setUploading(false);
    }
  };

  // ==========================================
  // CLOSE PREVIEW
  // ==========================================

  const closePreview = () => {
    setPreviewDocument(null);
    setPreviewError("");
    setPreviewHtml("");
    setPreviewUrl("");
  };

  // ==========================================
  // VIEW DOCUMENT
  // ==========================================

  const handleViewDocument = async (doc) => {
    const id = doc._id || doc.id;

    const fileName =
      doc.originalName ||
      doc.fileName ||
      doc.name ||
      "document";

    const extension =
      fileName.split(".").pop()?.toLowerCase();

    // Open the modal immediately
    setPreviewDocument(doc);
    setPreviewLoading(true);
    setPreviewError("");
    setPreviewHtml("");
    setPreviewUrl("");

    try {
      if (!id) {
        throw new Error("Document ID is missing.");
      }

      // Fetch the file silently for preview.
      // This does not trigger a browser download.
      const response = await API.get(
        `/documents/${id}/download`,
        {
          responseType: "blob",
        }
      );

      const blob = response.data;

      // PDF preview
      if (extension === "pdf") {
        const fileBlob = new Blob([blob], {
          type: "application/pdf",
        });

        const url = URL.createObjectURL(fileBlob);

        setPreviewUrl(url);
      }

      // Image preview
      else if (
        ["jpg", "jpeg", "png", "gif", "webp"].includes(extension)
      ) {
        const url = URL.createObjectURL(blob);

        setPreviewUrl(url);
      }

      // DOCX preview
      else if (extension === "docx") {
        const arrayBuffer = await blob.arrayBuffer();

        const result = await mammoth.convertToHtml({
          arrayBuffer,
        });

        const safeHtml = DOMPurify.sanitize(result.value, {
          USE_PROFILES: {
            html: true,
          },
        });

        setPreviewHtml(safeHtml);
      }

      // Legacy DOC
      else if (extension === "doc") {
        throw new Error(
          "This is an older .doc Word document. Please convert it to .docx or PDF to preview it here."
        );
      }

      // Unsupported formats
      else {
        throw new Error(
          "Preview is not supported for this file format."
        );
      }
    } catch (err) {
      console.error("Document preview failed:", err);

      setPreviewError(
        err.response?.data?.message ||
          err.message ||
          "Unable to preview this document."
      );
    } finally {
      setPreviewLoading(false);
    }
  };

  // ==========================================
  // CLEAN UP PREVIEW URL
  // ==========================================

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // ==========================================
  // DOWNLOAD DOCUMENT
  // ==========================================

  const handleDownload = async (doc) => {
    try {
      const id = doc._id || doc.id;

      const name =
        doc.originalName ||
        doc.fileName ||
        doc.name ||
        "document";

      await documentService.download(id, name);
    } catch (err) {
      console.error("Download failed:", err);

      setMessageType("error");
      setMessage("Unable to download this document.");
    }
  };

  // ==========================================
  // DELETE DOCUMENT
  // ==========================================

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);

      await documentService.remove(
        deleteTarget._id || deleteTarget.id
      );

      setDeleteTarget(null);

      setMessageType("success");
      setMessage("Document deleted successfully.");

      await fetchDocuments();
    } catch (err) {
      console.error("Delete failed:", err);

      setMessageType("error");
      setMessage(
        err.response?.data?.message ||
          "Unable to delete document."
      );
    } finally {
      setDeleting(false);
    }
  };

  // ==========================================
  // INITIAL LOADER
  // ==========================================

  if (loading && !documents.length) {
    return <Loader text="Loading document vault..." />;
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
            FIRM ARCHIVE
          </p>

          <h1>Document Vault</h1>

          <p className="page-description">
            Store and organise case files and legal documents.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={18} />
          Choose Document
        </button>
      </div>

      {/* NOTIFICATIONS */}

      {(message || error) && (
        <div
          className={`alert ${
            messageType === "error" || error
              ? "alert-error"
              : "alert-info"
          }`}
        >
          {message || error}
        </div>
      )}

      <div className="document-layout">

        {/* UPLOAD PANEL */}

        <article className="panel upload-panel">

          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">
                ADD TO ARCHIVE
              </p>

              <h2>Upload Document</h2>
            </div>

            <Upload size={20} />
          </div>

          <form onSubmit={handleUpload}>

            {/* FILE DROPZONE */}

            <div
              className="upload-dropzone"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFileSelect(e.dataTransfer.files?.[0]);
              }}
            >
              <div className="upload-icon">
                <FolderOpen size={27} />
              </div>

              <strong>
                {selectedFile
                  ? selectedFile.name
                  : "Choose a file to upload"}
              </strong>

              <span>
                PDF, DOC, DOCX, JPG or PNG
              </span>

              <input
                ref={fileRef}
                type="file"
                hidden
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={(e) =>
                  handleFileSelect(e.target.files?.[0])
                }
              />
            </div>

            {/* SELECTED FILE */}

            {selectedFile && (
              <div className="selected-upload-file">
                <FileText size={19} />

                <span title={selectedFile.name}>
                  {selectedFile.name}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);

                    if (fileRef.current) {
                      fileRef.current.value = "";
                    }
                  }}
                  disabled={uploading}
                  aria-label="Remove selected file"
                >
                  ×
                </button>
              </div>
            )}

            {/* CATEGORY */}

            <label className="form-field">
              Document Category

              <select
                value={uploadCategory}
                onChange={(e) =>
                  setUploadCategory(e.target.value)
                }
              >
                {DOCUMENT_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            {/* CASE SELECTION */}

            <label className="form-field">
              Related Case

              <select
                value={caseId}
                onChange={(e) =>
                  setCaseId(e.target.value)
                }
                disabled={casesLoading}
              >
                <option value="">
                  General Document (No Case)
                </option>

                {cases.map((item) => (
                  <option
                    key={item._id}
                    value={item._id}
                  >
                    {item.caseNumber || "No case number"}
                    {" - "}
                    {item.clientName || "Unknown client"}
                  </option>
                ))}
              </select>

              <small>
                Select a case to make this document visible
                in that case's Documents section.
              </small>
            </label>

            {/* UPLOAD BUTTON */}

            <button
              type="submit"
              className="btn btn-primary upload-submit"
              disabled={uploading || casesLoading}
            >
              {uploading
                ? "Uploading..."
                : "Upload to Vault"}
            </button>

          </form>
        </article>

        {/* DOCUMENT LIST */}

        <article className="panel document-list-panel">

          <div className="document-list-heading">
            <div>
              <p className="panel-eyebrow">
                YOUR FILES
              </p>

              <h2>Stored Documents</h2>
            </div>

            <span className="panel-tag">
              {documents.length} files
            </span>
          </div>

          {/* FILTERS */}

          <div className="document-filters">

            <label className="search-input">
              <Search size={17} />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search documents..."
              />
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option value="All">
                All Categories
              </option>

              {DOCUMENT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </div>

          {/* DOCUMENT ROWS */}

          <div className="document-list">

            {filteredDocuments.length > 0 ? (
              filteredDocuments.map((doc) => {
                const id = doc._id || doc.id;

                const linkedCase =
                  typeof doc.caseId === "object" &&
                  doc.caseId !== null
                    ? doc.caseId
                    : cases.find(
                        (item) => item._id === doc.caseId
                      );

                return (
                  <div
                    className="document-row"
                    key={id}
                  >

                    <div className="document-file-icon">
                      <FileText size={22} />
                    </div>

                    <div className="document-file-info">
                      <strong>
                        {doc.originalName ||
                          doc.fileName ||
                          doc.name ||
                          "Unnamed document"}
                      </strong>

                      <span>
                        {doc.category || "Uncategorised"}
                        {" · "}
                        {formatDate(
                          doc.createdAt || doc.uploadedAt
                        )}
                      </span>

                      <small>
                        {linkedCase
                          ? `Case: ${
                              linkedCase.caseNumber ||
                              linkedCase.caseId ||
                              linkedCase.clientName
                            }`
                          : "General Document (Not linked to a case)"}
                      </small>
                    </div>

                    {/* DOCUMENT ACTIONS */}

                    <div className="document-actions">

                      <button
                        type="button"
                        className="icon-btn view-icon"
                        title="View Document"
                        aria-label="View document"
                        onClick={() =>
                          handleViewDocument(doc)
                        }
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        className="icon-btn"
                        title="Download Document"
                        aria-label="Download document"
                        onClick={() =>
                          handleDownload(doc)
                        }
                      >
                        <Download size={17} />
                      </button>

                      <button
                        type="button"
                        className="icon-btn danger-icon"
                        title="Delete Document"
                        aria-label="Delete document"
                        onClick={() =>
                          setDeleteTarget(doc)
                        }
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <FileText size={30} />

                <h3>No documents found</h3>

                <p>
                  Upload your first document to get started.
                </p>
              </div>
            )}

          </div>
        </article>
      </div>

      {/* ======================================
          DOCUMENT PREVIEW MODAL
      ====================================== */}

      {previewDocument && (
        <div
          className="document-preview-overlay"
          onClick={closePreview}
        >
          <div
            className="document-preview-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="document-preview-header">
              <div className="document-preview-title">
                <FileText size={21} />

                <div>
                  <h3>
                    {previewDocument.originalName ||
                      previewDocument.fileName ||
                      previewDocument.name ||
                      "Document"}
                  </h3>

                  <span>Document Preview</span>
                </div>
              </div>

              <button
                type="button"
                className="document-preview-close"
                onClick={closePreview}
                aria-label="Close preview"
              >
                <X size={21} />
              </button>
            </div>

            <div className="document-preview-body">

              {previewLoading && (
                <div className="document-preview-state">
                  <LoaderCircle
                    size={36}
                    className="preview-spinner"
                  />

                  <p>Loading document preview...</p>
                </div>
              )}

              {!previewLoading && previewError && (
                <div className="document-preview-state preview-error">
                  <AlertCircle size={38} />

                  <p>{previewError}</p>
                </div>
              )}

              {!previewLoading &&
                !previewError &&
                previewUrl && (
                  previewDocument.originalName
                    ?.toLowerCase()
                    .endsWith(".pdf") ||
                  previewDocument.fileName
                    ?.toLowerCase()
                    .endsWith(".pdf") ? (
                    <iframe
                      title="PDF Preview"
                      src={previewUrl}
                      className="document-preview-frame"
                    />
                  ) : (
                    <div className="document-preview-image-wrapper">
                      <img
                        src={previewUrl}
                        alt="Document Preview"
                        className="document-preview-image"
                      />
                    </div>
                  )
                )}

              {!previewLoading &&
                !previewError &&
                previewHtml && (
                  <article className="document-word-preview">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: previewHtml,
                      }}
                    />
                  </article>
                )}

            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete document"
          message={`Are you sure you want to permanently delete ${
            deleteTarget.originalName || "this document"
          }?`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={deleting}
        />
      )}

      {/* INLINE PREVIEW STYLES */}

      <style>{`
        .document-preview-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(25, 15, 20, 0.78);
          backdrop-filter: blur(5px);
        }

        .document-preview-modal {
          width: min(1100px, 96vw);
          height: min(850px, 92vh);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #faf7f1;
          border: 1px solid rgba(198, 164, 119, 0.45);
          border-radius: 14px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.35);
        }

        .document-preview-header {
          min-height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 14px 22px;
          color: white;
          background: #351e29;
          border-bottom: 2px solid #c6a477;
        }

        .document-preview-title {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .document-preview-title > svg {
          flex-shrink: 0;
          color: #d6b77a;
        }

        .document-preview-title h3 {
          margin: 0;
          font-size: 15px;
          overflow-wrap: anywhere;
        }

        .document-preview-title span {
          display: block;
          margin-top: 4px;
          color: #d6c8c0;
          font-size: 12px;
        }

        .document-preview-close {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          color: white;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 8px;
          cursor: pointer;
        }

        .document-preview-close:hover {
          color: #351e29;
          background: #d6b77a;
        }

        .document-preview-body {
          flex: 1;
          min-height: 0;
          overflow: auto;
          background: #e9e5df;
        }

        .document-preview-frame {
          width: 100%;
          height: 100%;
          min-height: 600px;
          display: block;
          border: 0;
          background: white;
        }

        .document-preview-image-wrapper {
          min-height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px;
        }

        .document-preview-image {
          max-width: 100%;
          max-height: 75vh;
          object-fit: contain;
          background: white;
          box-shadow: 0 5px 25px rgba(0,0,0,0.12);
        }

        .document-preview-state {
          min-height: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          padding: 30px;
          color: #493b32;
          text-align: center;
        }

        .preview-error svg {
          color: #702c3b;
        }

        .preview-spinner {
          color: #702c3b;
          animation: documentPreviewSpin 1s linear infinite;
        }

        @keyframes documentPreviewSpin {
          to {
            transform: rotate(360deg);
          }
        }

        .document-word-preview {
          width: min(850px, calc(100% - 40px));
          min-height: 100%;
          margin: 24px auto;
          padding: 55px 65px;
          color: #242424;
          background: white;
          font-family: Arial, sans-serif;
          font-size: 14px;
          line-height: 1.75;
          overflow-wrap: anywhere;
          box-shadow: 0 5px 25px rgba(0,0,0,0.1);
        }

        .document-word-preview table {
          width: 100%;
          border-collapse: collapse;
        }

        .document-word-preview td,
        .document-word-preview th {
          padding: 8px;
          border: 1px solid #aaa;
        }

        .document-word-preview img {
          max-width: 100%;
          height: auto;
        }

        @media(max-width: 600px) {
          .document-preview-overlay {
            padding: 8px;
          }

          .document-preview-modal {
            width: 100%;
            height: 94vh;
          }

          .document-preview-header {
            padding: 12px;
          }

          .document-word-preview {
            width: calc(100% - 20px);
            margin: 10px auto;
            padding: 25px 18px;
          }
        }
      `}</style>

    </section>
  );
}
