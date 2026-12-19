import { useEffect, useState } from "react";
import API from "../services/api";

export default function useExpertiseAreas() {
  const [expertiseAreas, setExpertiseAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchExpertiseAreas = async () => {
      try {
        const response = await API.get(
          "/website-content/public/expertise"
        );

        const areas = Array.isArray(response.data)
          ? response.data
          : [];

        const formattedAreas = areas.map((item) => ({
          id: item._id,
          number: String(item.displayOrder).padStart(2, "0"),
          title: item.title,
          description: item.data?.description || "",
          icon: item.data?.icon || "Scale",
          services: item.data?.services || [],
        }));

        if (isMounted) {
          setExpertiseAreas(formattedAreas);
          setError("");
        }
      } catch (err) {
        console.error("Expertise API Error:", err);
        console.error("API Response:", err.response?.data);

        if (isMounted) {
          setError("Unable to load expertise areas.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchExpertiseAreas();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    expertiseAreas,
    loading,
    error,
  };
}