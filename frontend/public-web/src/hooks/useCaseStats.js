
import { useEffect, useState } from "react";
import API from "../services/api";

const defaultStats = {
  eyebrow: "Our Experience in Numbers",
  number: "0+",
  title: "Cases Handled",
  description: "District & Sessions Court / High Court",
};

export default function useCaseStats() {
  const [caseStats, setCaseStats] = useState(defaultStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchCaseStats = async () => {
      try {
        const response = await API.get(
          "/website-content/public/item/total-cases-handled"
        );

        const document = response.data?.data?.slug
          ? response.data.data
          : response.data;

        if (!document?.data) {
          throw new Error("Case statistics not found.");
        }

        if (isMounted) {
          setCaseStats({
            ...defaultStats,
            ...document.data,
          });
        }
      } catch (err) {
        console.error("Error fetching case statistics:", err);

        if (isMounted) {
          setError("Unable to load case statistics.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCaseStats();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    caseStats,
    loading,
    error,
  };
}
