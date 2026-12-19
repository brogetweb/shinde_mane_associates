
// import { Scale } from "lucide-react";
// import useCaseStats from "../../hooks/useCaseStats";

// export default function CaseStatsSection() {
//   const {
//     caseStats,
//     loading,
//     error,
//   } = useCaseStats();

//   return (
//     <section className="case-stats-section">
//       <div className="section-container">

//         <div className="case-stats-content">

//           <div className="case-stats-icon">
//             <Scale size={34} strokeWidth={1.4} />
//           </div>

//           <div className="case-stats-number">
//             {loading ? "..." : caseStats.number}
//           </div>

//           <div className="case-stats-divider"></div>

//           <div className="case-stats-text">

//             <span>{caseStats.eyebrow}</span>

//             <h2>{caseStats.title}</h2>

//             <p>
//               {caseStats.description}
//             </p>

//             {error && (
//               <small>{error}</small>
//             )}

//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { Scale } from "lucide-react";
import useCaseStats from "../../hooks/useCaseStats";

export default function CaseStatsSection() {
  const { caseStats, loading, error } = useCaseStats();

  const statsRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [displayCount, setDisplayCount] = useState(0);

  const statsData = caseStats?.data || caseStats || {};
  const rawNumber = statsData.number ?? "";
  const explicitSuffix = statsData.suffix ?? "";
  const eyebrow = statsData.eyebrow ?? "";
  const title = statsData.title ?? "";
  const description = statsData.description ?? "";

  const rawString = String(rawNumber).trim();
  const match = rawString.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  const numericPart = match ? match[1].replace(/,/g, "") : "";
  const suffix = explicitSuffix || (match ? match[2].trim() : "");

  useEffect(() => {
    const element = statsRef.current;
    if (!element || loading || rawString === "") return;

    const targetValue = Number(numericPart);

    hasAnimatedRef.current = false;
    let animationFrame;

    if (!Number.isFinite(targetValue) || numericPart === "") {
      setDisplayCount(rawString);
      return;
    }

    setDisplayCount(0);

    const runAnimation = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplayCount(targetValue);
        return;
      }

      const duration = 1800;
      const startTime = performance.now();

      const animate = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);

        setDisplayCount(Math.round(targetValue * eased));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    if (!("IntersectionObserver" in window)) {
      hasAnimatedRef.current = true;
      runAnimation();
      return () => cancelAnimationFrame(animationFrame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        runAnimation();
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [loading, rawString, numericPart]);

  const renderedNumber = loading
    ? "..."
    : rawString === ""
    ? ""
    : displayCount;

  return (
    <section className="case-stats-section" ref={statsRef}>
      <div className="section-container">
        <div className="case-stats-content">
          <div className="case-stats-icon">
            <Scale size={34} strokeWidth={1.4} />
          </div>

          <div className="case-stats-number">
            {renderedNumber}{suffix && <span>{suffix}</span>}
          </div>

          <div className="case-stats-divider" />

          <div className="case-stats-text">
            {eyebrow && <span>{eyebrow}</span>}
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
            {error && <small className="case-stats-error">{error}</small>}
          </div>
        </div>
      </div>
    </section>
  );
}
