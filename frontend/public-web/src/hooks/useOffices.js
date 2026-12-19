
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function useOffices() {
  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOffices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${API_URL}/website-content/public/office`
        );

        const result = response.data;

        const officeList = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : [];

        const sortedOffices = officeList
          .filter((office) => office.published !== false)
          .sort(
            (a, b) =>
              (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
          );

        setOffices(sortedOffices);
      } catch (err) {
        console.error("Office fetching error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load office information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOffices();
  }, []);

  return { offices, loading, error };
}
