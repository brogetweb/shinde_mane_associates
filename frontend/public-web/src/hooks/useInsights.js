
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function useInsights(type = "blog") {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${API_URL}/website-content/public/${type}`
        );

        const result = response.data;

        const contentList = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : [];

        const publishedContent = contentList
          .filter((item) => item.published !== false)
          .sort(
            (a, b) =>
              (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
          );

        setInsights(publishedContent);
      } catch (err) {
        console.error(`Error fetching ${type}:`, err);

        setError(
          err.response?.data?.message ||
            `Unable to load ${type === "blog" ? "blogs and articles" : "media and events"}.`
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, [type]);

  return { insights, loading, error };
}
