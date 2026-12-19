import { useCallback, useEffect, useState } from "react";
import caseService from "../services/caseService";

export default function useCases() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCases = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError("");

      const result = await caseService.getAll(params);

      const list = Array.isArray(result)
        ? result
        : result.items || result.cases || result.data || [];

      setCases(list);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load cases."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCases();
  }, [fetchCases]);

  const addCase = async (data) => {
    const result = await caseService.create(data);
    await fetchCases();
    return result;
  };

  const editCase = async (id, data) => {
    const result = await caseService.update(id, data);
    await fetchCases();
    return result;
  };

  const deleteCase = async (id) => {
    const result = await caseService.remove(id);
    await fetchCases();
    return result;
  };

  return {
    cases,
    loading,
    error,
    fetchCases,
    addCase,
    editCase,
    deleteCase
  };
}