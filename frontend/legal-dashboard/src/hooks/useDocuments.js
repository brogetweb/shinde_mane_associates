import { useCallback, useEffect, useState } from "react";
import documentService from "../services/documentService";

export default function useDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDocuments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await documentService.getAll();

      setDocuments(
        Array.isArray(result)
          ? result
          : result.items || result.documents || result.data || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load documents."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return {
    documents,
    loading,
    error,
    fetchDocuments
  };
}