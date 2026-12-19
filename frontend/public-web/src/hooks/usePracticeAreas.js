import { useEffect, useState } from "react";
import API from "../services/api";

export default function usePracticeAreas() {
  const [practiceAreas, setPracticeAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPracticeAreas = async () => {
      try {
        const response = await API.get(
          "/website-content/public/practice-area"
        );

        const areas = Array.isArray(response.data)
          ? response.data
          : [];

        // Convert MongoDB documents into the format used by your cards.
        const formattedAreas = areas.map((item) => ({
          ...item.data,
          id: item._id,
          title: item.title,
          slug: item.slug,
        }));

        setPracticeAreas(formattedAreas);
      } catch (err) {
        console.error("Error fetching practice areas:", err);
        setError("Unable to load practice areas.");
      } finally {
        setLoading(false);
      }
    };

    fetchPracticeAreas();
  }, []);

  return { practiceAreas, loading, error };
}