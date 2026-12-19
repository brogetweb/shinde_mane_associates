
import { useEffect, useState } from "react";
import API from "../services/api";

export default function useTeamMembers() {
  const [teamMembers, setTeamMembers] = useState({
    lawyers: [],
    juniors: [],
    staff: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchTeamMembers = async () => {
      try {
        const response = await API.get(
          "/website-content/public/team"
        );

        // Support both direct arrays and wrapped API responses
        const members = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.data)
          ? response.data.data
          : Array.isArray(response.data?.items)
          ? response.data.items
          : [];

        const formattedMembers = members
          .filter((item) => item.published !== false)
          .map((item) => {
            const category = (
              item.data?.category || ""
            ).toLowerCase();

            return {
              id: item._id,
              name: item.title || "",
              designation: item.data?.designation || "",
              qualifications: item.data?.qualifications || "",
              expertise: Array.isArray(item.data?.expertise)
                ? item.data.expertise
                : [],
              image: item.data?.image || "",
              category:
                category === "seniors" || category === "lawyers"
                  ? "lawyers"
                  : category,
              displayOrder: item.displayOrder ?? 0,
            };
          })
          .sort(
            (a, b) => a.displayOrder - b.displayOrder
          );

        const groupedMembers = {
          lawyers: formattedMembers.filter(
            (member) => member.category === "lawyers"
          ),

          juniors: formattedMembers.filter(
            (member) => member.category === "juniors"
          ),

          staff: formattedMembers.filter(
            (member) => member.category === "staff"
          ),
        };

        if (isMounted) {
          setTeamMembers(groupedMembers);
          setError("");
        }
      } catch (err) {

        if (isMounted) {
          setError("Unable to load team members.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchTeamMembers();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    teamMembers,
    loading,
    error,
  };
}
