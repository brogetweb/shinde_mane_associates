
import { useState } from "react";
import {
  Upload,
  FileText,
  X,
  Paperclip,
  AlertCircle,
} from "lucide-react";

import Modal from "../common/Modal";
import {
  CASE_STATUSES,
  CASE_TYPES,
} from "../../data/caseOptions";

import { DEFAULT_CASE } from "../../utils/constants";
import documentService from "../../services/documentService";

const DOCUMENT_CATEGORIES = [
  "Pleading",
  "Draft",
  "Order",
  "Judgment",
  "Notice",
  "Evidence",
  "Agreement",
  "Other",
];

export default function CaseForm({
  initialData,
  onClose,
  onSubmit,
}) {
  // ==========================================
  // FORM STATES
  // ==========================================

  const [form, setForm] = useState({
    ...DEFAULT_CASE,
    ...(initialData || {}),
    mobile: String(initialData?.mobile || ""),
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Document upload states
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [documentCategory, setDocumentCategory] = useState("Pleading");
  const [uploadProgress, setUploadProgress] = useState("");

  // Stores the case after it has been saved.
  // This prevents duplicate case creation when document
  // uploads fail and the user retries.
  const [savedCaseForUpload, setSavedCaseForUpload] = useState(null);

  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==========================================
  // SELECT DOCUMENTS
  // ==========================================

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []);

    setSelectedFiles((previous) => [
      ...previous,
      ...files,
    ]);

    // Allow selecting the same file again
    event.target.value = "";
  };

  // ==========================================
  // REMOVE SELECTED DOCUMENT
  // ==========================================

  const removeSelectedFile = (index) => {
    setSelectedFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  };

  // ==========================================
  // FORMAT FILE SIZE
  // ==========================================

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // ==========================================
  // GET SAVED CASE MONGODB ID
  // ==========================================

  const getSavedCaseId = (savedCase) => {
    return (
      savedCase?._id ||
      savedCase?.data?._id ||
      savedCase?.case?._id ||
      savedCase?.data?.case?._id ||
      initialData?._id ||
      initialData?.id ||
      null
    );
  };

  // ==========================================
  // PREPARE BACKEND PAYLOAD
  // ==========================================

  const preparePayload = () => {
    return {
      caseNumber: String(form.caseNumber || "").trim(),

      caseType: form.caseType || undefined,

      status: form.status || undefined,

      clientName: String(form.clientName || "").trim(),

      // Mobile must be a string
      mobile: String(form.mobile || "").trim(),

      email: String(form.email || "").trim() || undefined,

      courtName: String(form.courtName || "").trim(),

      courtLocation:
        String(form.courtLocation || "").trim() || undefined,

      judgeName:
        String(form.judgeName || "").trim() || undefined,

      advocateName:
        String(form.advocateName || "").trim() || undefined,

      nextHearingDate:
        form.nextHearingDate || undefined,

      totalFees: Number(form.totalFees || 0),

      notes: String(form.notes || "").trim(),
    };
  };

  // ==========================================
  // UPLOAD CASE DOCUMENTS
  // ==========================================

  const uploadCaseDocuments = async (savedCase) => {
    if (selectedFiles.length === 0) {
      return [];
    }

    const savedCaseId = getSavedCaseId(savedCase);

    if (!savedCaseId) {
      throw new Error(
        "Case was saved, but its MongoDB ID was not returned. Documents could not be uploaded."
      );
    }

    const failedFiles = [];

    for (let index = 0; index < selectedFiles.length; index++) {
      const file = selectedFiles[index];

      try {
        setUploadProgress(
          `Uploading document ${index + 1} of ${selectedFiles.length}: ${file.name}`
        );

        await documentService.upload(file, {
          category: documentCategory,
          description: "",
          caseId: savedCaseId,
        });
      } catch (uploadError) {
        console.error(
          `Failed to upload ${file.name}:`,
          uploadError
        );

        failedFiles.push(file);
      }
    }

    return failedFiles;
  };

  // ==========================================
  // HANDLE FORM SUBMISSION
  // ==========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      let savedCase;

      // If the case was already saved, retry only the
      // failed document uploads.
      if (savedCaseForUpload) {
        savedCase = savedCaseForUpload;
      } else {
        const casePayload = preparePayload();

        // Save or update case
        savedCase = await onSubmit(casePayload);

        // Store saved case for document upload retry
        if (!initialData) {
          setSavedCaseForUpload(savedCase);
        }
      }

      // Upload documents after saving the case
      if (selectedFiles.length > 0) {
        const failedFiles = await uploadCaseDocuments(savedCase);

        if (failedFiles.length > 0) {
          setSelectedFiles(failedFiles);

          throw new Error(
            `Case saved successfully, but ${failedFiles.length} document(s) could not be uploaded. Please retry or upload them from the Document Vault.`
          );
        }
      }

      // Close only after successful case save and uploads
      onClose();

    } catch (err) {
      console.error("Case form submission failed:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to save case."
      );

    } finally {
      setSaving(false);
      setUploadProgress("");
    }
  };

  // ==========================================
  // RENDER FORM
  // ==========================================

  return (
    <Modal
      title={initialData ? "Update Case" : "Create New Case"}
      subtitle="Enter case information and attach related documents."
      onClose={onClose}
      wide
    >
      <form
        className="form-container"
        onSubmit={handleSubmit}
      >
        {/* ERROR MESSAGE */}

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        {/* ======================================
            CASE INFORMATION
        ====================================== */}

        <div className="form-section-title">
          Case Information
        </div>

        <div className="form-grid">

          <label className="form-field">
            Case Number *
            <input
              type="text"
              name="caseNumber"
              value={form.caseNumber || ""}
              onChange={handleChange}
              placeholder="e.g. CIV/2026/001"
              required
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field">
            Case Type
            <select
              name="caseType"
              value={form.caseType || ""}
              onChange={handleChange}
              disabled={Boolean(savedCaseForUpload)}
            >
              {CASE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            Status
            <select
              name="status"
              value={form.status || ""}
              onChange={handleChange}
              disabled={Boolean(savedCaseForUpload)}
            >
              {CASE_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            Court Name *
            <input
              type="text"
              name="courtName"
              value={form.courtName || ""}
              onChange={handleChange}
              placeholder="Enter court name"
              required
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field">
            Court Location
            <input
              type="text"
              name="courtLocation"
              value={form.courtLocation || ""}
              onChange={handleChange}
              placeholder="Enter court location"
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field">
            Judge Name
            <input
              type="text"
              name="judgeName"
              value={form.judgeName || ""}
              onChange={handleChange}
              placeholder="Enter judge name"
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field">
            Next Hearing Date
            <input
              type="date"
              name="nextHearingDate"
              value={form.nextHearingDate?.slice(0, 10) || ""}
              onChange={handleChange}
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

        </div>

        {/* ======================================
            CLIENT INFORMATION
        ====================================== */}

        <div className="form-section-title">
          Client Information
        </div>

        <div className="form-grid">

          <label className="form-field">
            Client Name *
            <input
              type="text"
              name="clientName"
              value={form.clientName || ""}
              onChange={handleChange}
              placeholder="Enter client name"
              required
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field">
            Mobile Number *
            <input
              type="tel"
              name="mobile"
              value={form.mobile || ""}
              onChange={handleChange}
              placeholder="Enter mobile number"
              required
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field form-field-full">
            Email Address
            <input
              type="email"
              name="email"
              value={form.email || ""}
              onChange={handleChange}
              placeholder="Enter email address"
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field">
            Advocate Name
            <input
              type="text"
              name="advocateName"
              value={form.advocateName || ""}
              onChange={handleChange}
              placeholder="Enter advocate name"
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

        </div>

        {/* ======================================
            FEES AND NOTES
        ====================================== */}

        <div className="form-section-title">
          Fees & Notes
        </div>

        <div className="form-grid">

          <label className="form-field">
            Total Fees (₹)
            <input
              type="number"
              min="0"
              name="totalFees"
              value={form.totalFees ?? ""}
              onChange={handleChange}
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

          <label className="form-field form-field-full">
            Case Notes
            <textarea
              name="notes"
              value={form.notes || ""}
              onChange={handleChange}
              rows="3"
              placeholder="Add case notes..."
              disabled={Boolean(savedCaseForUpload)}
            />
          </label>

        </div>

        {/* ======================================
            DOCUMENT UPLOAD
        ====================================== */}

        <div className="form-section-title case-form-document-title">
          <span>Case Documents</span>

          <span className="case-form-optional">
            Optional
          </span>
        </div>

        <div className="case-form-document-section">

          <div className="case-form-document-heading">

            <div className="case-form-document-heading-icon">
              <Paperclip size={21} />
            </div>

            <div>
              <h3>Attach Case Documents</h3>

              <p>
                Upload petitions, judgments, evidence, notices
                and other case-related files.
              </p>
            </div>

          </div>

          {/* DOCUMENT CATEGORY */}

          <label className="form-field case-form-document-category">
            Document Category

            <select
              value={documentCategory}
              onChange={(event) =>
                setDocumentCategory(event.target.value)
              }
              disabled={saving}
            >
              {DOCUMENT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          {/* FILE PICKER */}

          <label className="case-form-upload-area">

            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              disabled={saving}
            />

            <div className="case-form-upload-icon">
              <Upload size={25} />
            </div>

            <strong>
              Click to upload documents
            </strong>

            <span>
              PDF, DOC, DOCX, JPG or PNG
            </span>

            <small>
              You can select multiple documents.
            </small>

          </label>

          {/* SELECTED DOCUMENTS */}

          {selectedFiles.length > 0 && (
            <div className="case-form-selected-documents">

              <div className="case-form-selected-header">
                <strong>
                  Selected Documents ({selectedFiles.length})
                </strong>
              </div>

              {selectedFiles.map((file, index) => (
                <div
                  className="case-form-selected-file"
                  key={`${file.name}-${index}`}
                >

                  <div className="case-form-selected-file-icon">
                    <FileText size={20} />
                  </div>

                  <div className="case-form-selected-file-info">

                    <strong title={file.name}>
                      {file.name}
                    </strong>

                    <span>
                      {formatFileSize(file.size)}
                    </span>

                  </div>

                  <button
                    type="button"
                    className="case-form-remove-file"
                    onClick={() => removeSelectedFile(index)}
                    disabled={saving}
                    title="Remove document"
                  >
                    <X size={17} />
                  </button>

                </div>
              ))}

            </div>
          )}

          {/* UPLOAD PROGRESS */}

          {uploadProgress && (
            <div className="case-form-upload-progress">
              <Upload size={16} />
              <span>{uploadProgress}</span>
            </div>
          )}

          <p className="case-form-document-note">
            Documents will be linked to this case after the
            case information is saved.
          </p>

        </div>

        {/* ======================================
            FORM ACTIONS
        ====================================== */}

        <div className="form-actions">

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving
              ? uploadProgress
                ? "Uploading Documents..."
                : "Saving..."
              : savedCaseForUpload
                ? "Retry Document Upload"
                : initialData
                  ? "Update Case"
                  : "Create Case"}
          </button>

        </div>

      </form>
    </Modal>
  );
}
