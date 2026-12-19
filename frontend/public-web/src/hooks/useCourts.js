
import { useEffect, useState } from "react";
import API from "../services/api";

const defaultCourts = {
  eyebrow: "Our Jurisdiction",
  title: "Courts, Tribunals & Authorities",
  description:
    "The firm undertakes representation and legal work, subject to jurisdiction, professional enrolment and applicable procedural requirements, before the following forums.",
  items: [],
};

export default function useCourts() {
  const [courts, setCourts] = useState(defaultCourts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchCourts = async () => {
      try {
        const response = await API.get(
          "/website-content/public/item/courts-and-authorities"
        );

        const document = response.data?.data?.slug
          ? response.data.data
          : response.data;

        if (!document?.data) {
          throw new Error("Courts content not found.");
        }

        if (isMounted) {
          setCourts({
            ...defaultCourts,
            ...document.data,
            items: Array.isArray(document.data.items)
              ? document.data.items
              : [],
          });
        }
      } catch (err) {
        console.error("Error fetching courts:", err);

        if (isMounted) {
          setError("Unable to load courts and authorities.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCourts();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    courts,
    loading,
    error,
  };
}
