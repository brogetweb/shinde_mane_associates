
import { useEffect, useState } from "react";
import API from "../services/api";

export default function useAchievements() {
  const [achievements, setAchievements] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const response = await API.get(
          "/website-content/public/achievements"
        );

        const records = Array.isArray(response.data)
          ? response.data
          : [];

        const record = records.find(
          (item) => item.slug === "achievements"
        );

        setAchievements(record?.data || null);
      } catch (err) {
        console.error("Achievements Error:", err);
        setError("Unable to load achievements.");
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  return {
    achievements,
    loading,
    error,
  };
}
