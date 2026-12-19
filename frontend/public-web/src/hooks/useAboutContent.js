
import { useEffect, useState } from "react";
import API from "../services/api";

export default function useAboutContent() {
  const [aboutContent, setAboutContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchAboutContent = async () => {
      try {
        const response = await API.get(
          "/website-content/public/about"
        );

        const records = Array.isArray(response.data)
          ? response.data
          : [];

        const aboutRecord = records.find(
          (item) => item.slug === "about-us"
        );

        if (!aboutRecord) {
          throw new Error("About content not found");
        }

        if (isMounted) {
          setAboutContent({
            ...aboutRecord.data,
            id: aboutRecord._id,
            title: aboutRecord.title,
          });
          setError("");
        }
      } catch (err) {
        console.error("About API Error:", err);
        console.error("API Response:", err.response?.data);

        if (isMounted) {
          setError("Unable to load About Us content.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAboutContent();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    aboutContent,
    loading,
    error,
  };
}
