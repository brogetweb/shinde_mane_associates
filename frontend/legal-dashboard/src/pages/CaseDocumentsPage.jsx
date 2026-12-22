
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Download,
  Eye,
  FolderOpen,
} from "lucide-react";

import useDocuments from "../hooks/useDocuments";
import useCases from "../hooks/useCases";
import documentService from "../services/documentService";
import Loader from "../components/common/Loader";

const getDocumentName = (document) =>
  document.originalName ||
  document.fileName ||
  document.name ||
  "Untitled document";

const getCaseId = (item) =>
  typeof item.caseId === "object"
    ? item.caseId?._id
    : item.caseId;

export default function CaseDocumentsPage() {
  const {
    documents = [],
    loading,
    error,
    fetchDocuments,
  } = useDocuments();

  const { cases = [] } = useCases();

  const [search, setSearch] = useState("");
  const [selectedCase, setSelectedCase] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [actionError, setActionError] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const name = getDocumentName(document).toLowerCase();
      const query = search.toLowerCase();

      const matchesSearch =
        name.includes(query) ||
        String(document.category || "").toLowerCase().includes(query);

      const matchesCase =
        selectedCase === "all" ||
        String(getCaseId(document)) === selectedCase;

      const matchesCategory =
        selectedCategory === "all" ||
        document.category === selectedCategory;

      return matchesSearch && matchesCase && matchesCategory;
    });
  }, [documents, search, selectedCase, selectedCategory]);

  const categories = [
    ...new Set(
      documents.map((item) => item.category).filter(Boolean)
    ),
  ];

  const getCaseName = (document) => {
    const id = String(getCaseId(document) || "");
    const relatedCase = cases.find(
      (item) => String(item._id || item.id) === id
    );

    return relatedCase
      ? relatedCase.caseNumber || relatedCase.caseId || "Case"
      : "Unlinked document";
  };

  const handleDownload = async (document) => {
    const id = document._id || document.id;
    if (!id) return;

    try {
      setActionError("");
      setDownloadingId(id);

      const response = await documentService.download(id);
      const blob = response?.data ?? response;

      const fileUrl = URL.createObjectURL(blob);
      const anchor = window.document.createElement("a");

      anchor.href = fileUrl;
      anchor.download = getDocumentName(document);
      window.document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      URL.revokeObjectURL(fileUrl);
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to download document."
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const handleView = async (document) => {
    const id = document._id || document.id;
    if (!id) return;

    try {
      setActionError("");

      const response = await documentService.download(id);
      const blob = response?.data ?? response;
      const fileUrl = URL.createObjectURL(blob);

      window.open(fileUrl, "_blank", "noopener,noreferrer");

      setTimeout(() => URL.revokeObjectURL(fileUrl), 60000);
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to preview document."
      );
    }
  };

  const handleRefresh = async () => {
    try {
      await fetchDocuments();
    } catch {
      setActionError("Unable to refresh documents.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="case-documents-page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">CASE MANAGEMENT</span>
          <h1>Case Documents</h1>
          <p>Find and manage documents attached to legal cases.</p>
        </div>

        <button
          type="button"
          className="secondary-btn"
          onClick={handleRefresh}
        >
          Refresh
        </button>
      </div>

      {(error || actionError) && (
        <div className="case-page-error">
          {actionError ||
            (typeof error === "string"
              ? error
              : "Unable to load documents.")}
        </div>
      )}

      <div className="case-document-summary">
        <div>
          <FolderOpen size={22} />
          <span>Total Case Documents</span>
          <strong>{documents.length}</strong>
        </div>

        <div>
          <FileText size={22} />
          <span>Filtered Documents</span>
          <strong>{filteredDocuments.length}</strong>
        </div>
      </div>

      <section className="case-documents-panel">
        <div className="case-document-filters">
          <div className="case-document-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search document name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={selectedCase}
            onChange={(e) => setSelectedCase(e.target.value)}
          >
            <option value="all">All Cases</option>
            {cases.map((item) => (
              <option
                key={item._id || item.id}
                value={item._id || item.id}
              >
                {item.caseNumber || item.caseId || item.clientName}
              </option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {filteredDocuments.length === 0 ? (
          <div className="case-empty-state">
            <FolderOpen size={32} />
            <h3>No Documents Found</h3>
            <p>There are no documents matching your filters.</p>
          </div>
        ) : (
          <div className="case-document-list">
            {filteredDocuments.map((document) => {
              const id = document._id || document.id;

              return (
                <div className="case-document-row" key={id}>
                  <div className="case-document-file-icon">
                    <FileText size={23} />
                  </div>

                  <div className="case-document-details">
                    <strong>{getDocumentName(document)}</strong>
                    <span>
                      {document.category || "Uncategorized"} ·{" "}
                      {getCaseName(document)}
                    </span>
                    <small>
                      {document.createdAt || document.uploadedAt
                        ? new Date(
                            document.createdAt || document.uploadedAt
                          ).toLocaleDateString("en-IN")
                        : "Date unavailable"}
                    </small>
                  </div>

                  <div className="case-document-actions">
                    <button
                      type="button"
                      title="Preview"
                      onClick={() => handleView(document)}
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      type="button"
                      title="Download"
                      disabled={downloadingId === id}
                      onClick={() => handleDownload(document)}
                    >
                      <Download size={17} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
