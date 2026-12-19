
import { useEffect, useState } from "react";
import {
  FileText,
  RefreshCw,
  FolderOpen,
  Eye,
  AlertCircle,
  X,
} from "lucide-react";

import API from "../../services/api";
import { formatDate } from "../../utils/formatDate";


export default function CaseDocuments({ caseId }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Fetch documents associated with the selected case
  const fetchDocuments = async (isRefresh = false) => {
    if (!caseId) {
      setDocuments([]);
      setLoading(false);
      return;
    }

    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await API.get("/documents", {
        params: { caseId },
      });

      const result = Array.isArray(response.data)
        ? response.data
        : response.data?.data || [];

      setDocuments(result);
    } catch (err) {
      console.error("Failed to load case documents:", err);
      setError("Unable to load documents for this case.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [caseId]);

  // Open uploaded document in a new browser tab
  const handleViewDocument = async (doc) => {
    const previewWindow = window.open("", "_blank");

    if (!previewWindow) {
      alert("Please allow pop-ups to view this document.");
      return;
    }

    try {
      previewWindow.document.title = "Loading document";
      previewWindow.document.body.innerHTML =
        "<p style='font-family:Arial;padding:25px'>Loading document...</p>";

      const response = await API.get(
        `/documents/${doc._id}/download`,
        {
          responseType: "blob",
        }
      );

      const contentType =
        response.headers?.["content-type"] ||
        doc.mimeType ||
        "application/octet-stream";

      const blob = new Blob([response.data], {
        type: contentType,
      });

      const fileURL = window.URL.createObjectURL(blob);

      previewWindow.location.href = fileURL;

      // Release the temporary URL after the preview has had time to load.
      window.setTimeout(() => {
        window.URL.revokeObjectURL(fileURL);
      }, 60000);
    } catch (err) {
      console.error("Document preview failed:", err);

      previewWindow.close();

      alert("Unable to open this document. Please try again.");
    }
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Get file extension
  const getFileExtension = (fileName = "") => {
    return fileName.split(".").pop()?.toUpperCase() || "FILE";
  };

  if (!caseId) {
    return (
      <div className="case-documents-empty">
        <FolderOpen size={42} />
        <h3>No Case Selected</h3>
        <p>Select a case to view its associated documents.</p>
      </div>
    );
  }

  return (
    <div className="case-documents-container">
      {/* Section Header */}
      <div className="case-documents-section-header">
        <div>
          <h2>Case Documents</h2>
          <p>Documents uploaded for this particular case.</p>
        </div>

        <button
          type="button"
          className="case-documents-refresh-btn"
          onClick={() => fetchDocuments(true)}
          disabled={refreshing}
          title="Refresh documents"
        >
          <RefreshCw
            size={17}
            className={refreshing ? "refresh-spinning" : ""}
          />
          <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="case-documents-loading">
          <RefreshCw size={28} className="refresh-spinning" />
          <p>Loading case documents...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="case-documents-error">
          <AlertCircle size={20} />
          <span>{error}</span>

          <button
            type="button"
            onClick={() => fetchDocuments()}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && documents.length === 0 && (
        <div className="case-documents-empty">
          <div className="case-documents-empty-icon">
            <FolderOpen size={38} />
          </div>

          <h3>No Documents Found</h3>

          <p>
            No documents have been uploaded for this case yet.
            Upload a document and associate it with this case
            to see it here.
          </p>
        </div>
      )}

      {/* Document List */}
      {!loading && !error && documents.length > 0 && (
        <div className="case-documents-list">
          {documents.map((doc) => (
            <div
              className="case-document-item"
              key={doc._id}
            >
              <div className="case-document-icon">
                <FileText size={25} />
              </div>

              <div className="case-document-info">
                <h3 title={doc.originalName}>
                  {doc.originalName}
                </h3>

                <div className="case-document-meta">
                  <span className="case-document-category">
                    {doc.category || "Other"}
                  </span>

                  <span className="case-document-dot">•</span>

                  <span>
                    Uploaded:{" "}
                    {doc.createdAt
                      ? formatDate(doc.createdAt)
                      : "Date unavailable"}
                  </span>

                  <span className="case-document-dot">•</span>

                  <span>{formatFileSize(doc.size)}</span>
                </div>

                <span className="case-document-extension">
                  {getFileExtension(doc.originalName)}
                </span>
              </div>

              {/* View Document Button */}
              <div className="case-document-actions">
                <button
                  type="button"
                  className="case-document-view-btn"
                  onClick={() => handleViewDocument(doc)}
                  title="View uploaded document"
                >
                  <Eye size={17} />
                  <span>View Document</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Document Count */}
      {!loading && !error && documents.length > 0 && (
        <div className="case-documents-footer">
          <FileText size={15} />
          <span>
            {documents.length}{" "}
            {documents.length === 1 ? "document" : "documents"}{" "}
            associated with this case
          </span>
        </div>
      )}
    </div>
  );
}
