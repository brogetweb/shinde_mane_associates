
import { useEffect, useState } from "react";
import API from "../services/api";

export default function useCareer() {
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCareer = async () => {
      try {
        const response = await API.get(
          "/website-content/public/career"
        );

        const records = Array.isArray(response.data)
          ? response.data
          : [];

        const record = records.find(
          (item) => item.slug === "careers"
        );

        setCareer(record?.data || null);
      } catch (err) {
        console.error("Career API Error:", err);
        setError("Unable to load career information.");
      } finally {
        setLoading(false);
      }
    };

    fetchCareer();
  }, []);

  return { career, loading, error };
}
