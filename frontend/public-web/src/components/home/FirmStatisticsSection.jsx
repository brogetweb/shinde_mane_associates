// import { useEffect, useState } from "react";
// import SectionHeading from "../common/SectionHeading";
// import API from "../../services/api";

// export default function FirmStatisticsSection() {
//   const [statistics, setStatistics] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchStatistics = async () => {
//       try {
//         const response = await API.get(
//           "/website-content/public/firm-statistics"
//         );

//         const records = Array.isArray(response.data)
//           ? response.data
//           : [];

//         const record = records.find(
//           (item) => item.slug === "firm-statistics"
//         );

//         setStatistics(record?.data?.statistics || []);
//       } catch (err) {
//         console.error("Firm Statistics Error:", err);
//         setError("Unable to load firm statistics.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchStatistics();
//   }, []);

//   return (
//     <section className="firm-statistics-section section-padding">
//       <div className="section-container">

//         <SectionHeading
//           eyebrow="Our Firm"
//           title="Our Experience in Numbers."
//           description="A dedicated legal team committed to professional excellence and effective legal representation."
//         />

//         <div className="firm-statistics-grid">

//           {loading ? (
//             <p>Loading firm statistics...</p>
//           ) : error ? (
//             <p>{error}</p>
//           ) : statistics.length > 0 ? (
//             statistics.map((item, index) => (
//               <div className="firm-statistics-card" key={index}>
//                 <h3>
//                   {item.number}
//                   {item.suffix || ""}
//                 </h3>

//                 <p>{item.label}</p>
//               </div>
//             ))
//           ) : (
//             <p>No firm statistics available.</p>
//           )}

//         </div>

//       </div>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { Scale, Landmark, ShieldCheck, Award } from "lucide-react";
import API from "../../services/api";
import FirmStatsBanner from "../../assets/firmstatsbanner.png";

const ICON_MAP = [Scale, Landmark, ShieldCheck, Award];

export default function FirmStatisticsSection() {
  const [statistics, setStatistics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [counts, setCounts] = useState([]);

  const counterRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const response = await API.get(
          "/website-content/public/firm-statistics"
        );

        const records = Array.isArray(response.data)
          ? response.data
          : [];

        const record = records.find(
          (item) => item.slug === "firm-statistics"
        );

        const items = record?.data?.statistics || [];
        setStatistics(items);
        setCounts(items.map(() => 0));
      } catch (err) {
        console.error("Firm Statistics Error:", err);
        setError("Unable to load firm statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  useEffect(() => {
    const element = counterRef.current;
    if (!element || loading || statistics.length === 0) return;

    hasAnimatedRef.current = false;
    let animationFrame;

    const targetValues = statistics.map((item) => {
      const parsed = Number(String(item.number ?? "").replace(/,/g, ""));
      return Number.isFinite(parsed) ? parsed : 0;
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setCounts(targetValues);
          observer.disconnect();
          return;
        }

        const duration = 1800;
        const startTime = performance.now();

        const animate = (currentTime) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);

          setCounts(
            targetValues.map((target) => Math.round(target * eased))
          );

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [loading, statistics]);

  return (
    <section className="msa-counter-section">
      <div className="msa-counter-inner">
        <div className="msa-counter-visual">
          <div className="msa-counter-image-glow" />
          <img
            src={FirmStatsBanner}
            alt="Premium wooden judge gavel with golden details"
            className="msa-counter-gavel"
            loading="lazy"
          />
          <div className="msa-counter-gavel" />
        </div>

        <div className="msa-counter-container" ref={counterRef}>
          <div className="msa-counter-heading">
            <span>Our Firm</span>
            <h2>Our Experience in Numbers.</h2>
          </div>

          <div className="msa-counter-grid">
            {loading ? (
              <p>Loading firm statistics...</p>
            ) : error ? (
              <p>{error}</p>
            ) : statistics.length > 0 ? (
              statistics.map((item, index) => {
                const Icon = ICON_MAP[index % ICON_MAP.length];
                const displayNumber =
                  counts[index] !== undefined ? counts[index] : item.number;

                return (
                  <div
                    className="msa-counter-item"
                    key={index}
                    style={{ "--counter-index": index }}
                  >
                    <div className="msa-counter-icon">
                      <Icon size={34} strokeWidth={1.4} />
                    </div>

                    <div className="msa-counter-content">
                      <h3>
                        {displayNumber}
                        {item.suffix && <span>{item.suffix}</span>}
                      </h3>

                      <p>{item.label}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>No firm statistics available.</p>
            )}
          </div>

          <div className="msa-counter-bottom-line" />
        </div>
      </div>
    </section>
  );
}
