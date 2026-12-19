// import { Link } from "react-router-dom";
// import SectionHeading from "../common/SectionHeading";
// import PracticeAreaCard from "../cards/PracticeAreaCard";
// import { practiceAreas } from "../../data/practiceAreas";

// export default function PracticeAreasSection() {
//   return (
//     <section className="practice-section section-padding">
//       <div className="section-container">
//         <SectionHeading
//           eyebrow="Our Expertise"
//           title="Legal expertise shaped around your needs."
//           description="We approach every matter with careful analysis, informed strategy and a clear understanding of the client's objectives."
//         />

//         <div className="practice-grid">
//           {practiceAreas.slice(0, 6).map((area, index) => (
//             <PracticeAreaCard
//               key={area.id}
//               area={area}
//               index={index}
//             />
//           ))}
//         </div>

//         <Link to="/practice-areas" className="text-link">
//           Explore all practice areas →
//         </Link>
//       </div>
//     </section>
//   );
// }

// for api calling 

// import { Link } from "react-router-dom";
// import SectionHeading from "../common/SectionHeading";
// import PracticeAreaCard from "../cards/PracticeAreaCard";
// import usePracticeAreas from "../../hooks/usePracticeAreas";

// export default function PracticeAreasSection() {
//   const { practiceAreas, loading, error } = usePracticeAreas();

//   return (
//     <section className="practice-section section-padding">
//       <div className="section-container">
//         <SectionHeading
//           eyebrow="Our Expertise"
//           title="Legal expertise shaped around your needs."
//           description="We approach every matter with careful analysis, informed strategy and a clear understanding of the client's objectives."
//         />

//         <div className="practice-grid">
//           {loading ? (
//             <p>Loading practice areas...</p>
//           ) : error ? (
//             <p>{error}</p>
//           ) : practiceAreas.length > 0 ? (
//             practiceAreas.slice(0, 6).map((area, index) => (
//               <PracticeAreaCard
//                 key={area.id}
//                 area={area}
//                 index={index}
//               />
//             ))
//           ) : (
//             <p>No practice areas available.</p>
//           )}
//         </div>

//         <Link to="/practice-areas" className="text-link">
//           Explore all practice areas →
//         </Link>
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Scale } from "lucide-react";
import usePracticeAreas from "../../hooks/usePracticeAreas";

export default function PracticeAreasSection() {
  const { practiceAreas, loading, error } = usePracticeAreas();
  const [visibleMap, setVisibleMap] = useState({});
  const sectionRef = useRef(null);

  const displayedAreas = practiceAreas.slice(0, 6);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || loading) return;

    const elements = section.querySelectorAll(".practice-card-reveal");
    if (!elements.length) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const next = {};
      elements.forEach((_, i) => {
        next[i] = true;
      });
      setVisibleMap(next);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.revealIndex);
            setVisibleMap((prev) => ({ ...prev, [idx]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [loading, displayedAreas.length]);

  const isVisible = (idx) => (visibleMap[idx] ? "practice-card-visible" : "");

  return (
    <section className="practice-section" ref={sectionRef}>
      <div className="practice-container">
        <div
          data-reveal-index={0}
          className={`practice-heading practice-card-reveal ${isVisible(0)}`}
        >
          <div className="practice-eyebrow">
            <span />
            Our Expertise
            <span />
          </div>

          <h2>Legal expertise shaped around your needs.</h2>

          <p>
            We approach every matter with careful analysis, informed strategy and
            a clear understanding of the client&apos;s objectives.
          </p>
        </div>

        <div className="practice-grid">
          {loading ? (
            <p>Loading practice areas...</p>
          ) : error ? (
            <p>{error}</p>
          ) : displayedAreas.length > 0 ? (
            displayedAreas.map((area, index) => {
              const revealIdx = index + 1;
              const cardNumber = area.number || String(index + 1).padStart(2, "0");
              const rawDesc = area.description || area.shortDescription || "";
              const shortDesc =
                rawDesc.length > 145
                  ? `${rawDesc.slice(0, 145).trim()}…`
                  : rawDesc;
              const cardLink = area.slug
                ? `/practice-areas/${area.slug}`
                : `/practice-areas#practice-${cardNumber}`;

              return (
                <article
                  key={area.id ?? cardNumber}
                  data-reveal-index={revealIdx}
                  className={`practice-card practice-card-reveal ${isVisible(
                    revealIdx
                  )}`}
                  style={{ "--card-delay": `${index * 100}ms` }}
                >
                  <div className="practice-card-icon">
                    <Scale size={27} strokeWidth={1.45} />
                  </div>

                  <span className="practice-card-number">{cardNumber}</span>

                  <h3>{area.title}</h3>

                  <p>{shortDesc}</p>

                  <Link to={cardLink} className="practice-card-link">
                    Learn More
                    <ArrowRight size={18} />
                  </Link>
                </article>
              );
            })
          ) : (
            <p>No practice areas available.</p>
          )}
        </div>

        {(() => {
          const footerIdx = displayedAreas.length + 1;
          return (
            <div
              data-reveal-index={footerIdx}
              className={`practice-view-all practice-card-reveal ${isVisible(
                footerIdx
              )}`}
            >
              <div>
                <span>Complete Legal Counsel</span>
                <p>
                  Explore our full spectrum of advisory and litigation services.
                </p>
              </div>

              <Link to="/practice-areas" className="practice-view-link">
                Explore all practice areas
                <ArrowUpRight size={19} />
              </Link>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
