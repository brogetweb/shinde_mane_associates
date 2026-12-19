
// import { Link } from "react-router-dom";
// import { ArrowUpRight } from "lucide-react";

// import SectionHeading from "../common/SectionHeading";
// import useAchievements from "../../hooks/useAchievements";

// export default function AchievementsSection() {
//   const { achievements, loading, error } = useAchievements();

//   return (
//     <section className="achievements-preview-section section-padding">
//       <div className="section-container">

//         <SectionHeading
//           eyebrow="Our Achievements"
//           title="Our Commitment. Our Dedication. Our Achievements."
//           description={
//             achievements?.introduction?.[0] ||
//             "Our professional journey is built upon dedication, legal expertise, strategic representation and commitment to our clients."
//           }
//         />

//         <div className="achievements-preview-grid">

//           {loading ? (
//             <p>Loading achievements...</p>
//           ) : error ? (
//             <p>{error}</p>
//           ) : achievements?.highlights?.length > 0 ? (
//             achievements.highlights.slice(0, 3).map((item, index) => (
//               <article
//                 className="achievement-preview-card"
//                 key={item.title || index}
//               >
//                 <span className="achievement-number">
//                   {String(index + 1).padStart(2, "0")}
//                 </span>

//                 <h3>{item.title}</h3>

//                 <p>{item.description}</p>
//               </article>
//             ))
//           ) : (
//             <p>No achievements available.</p>
//           )}

//         </div>

//         <Link to="/achievements" className="text-link">
//           Explore All Achievements
//           <ArrowUpRight size={16} />
//         </Link>

//       </div>
//     </section>
//   );
// }

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Scale, Landmark, Lightbulb, ArrowUpRight } from "lucide-react";

import useAchievements from "../../hooks/useAchievements";

const icons = [Scale, Landmark, Lightbulb];

export default function AchievementsSection() {
  const { achievements, loading, error } = useAchievements();
  const sectionRef = useRef(null);

  const highlights = achievements?.highlights?.slice(0, 3) || [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || loading) return;

    const elements = section.querySelectorAll(".achievement-reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) =>
        element.classList.add("achievement-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("achievement-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [loading, highlights.length]);

  return (
    <section className="achievements-section" ref={sectionRef}>
      <div className="achievements-container">
        <div className="achievements-heading achievement-reveal">
          <span className="achievements-eyebrow">
            <span />
            Our Achievements
            <span />
          </span>

          <h2>Our Commitment. Our Dedication. Our Achievements.</h2>

          <p>
            {achievements?.introduction?.[0] ||
              "Our professional journey is built upon dedication, legal expertise, strategic representation and commitment to our clients."}
          </p>
        </div>

        <div className="achievements-grid">
          {loading ? (
            <p>Loading achievements...</p>
          ) : error ? (
            <p>{error}</p>
          ) : highlights.length > 0 ? (
            highlights.map((item, index) => {
              const Icon = icons[index % icons.length];
              const number = String(index + 1).padStart(2, "0");

              return (
                <article
                  className="achievement-item achievement-reveal"
                  key={item.title || index}
                  style={{ "--item-delay": `${index * 180}ms` }}
                >
                  <div className="achievement-visual">
                    <div className="achievement-circle-outer">
                      <div className="achievement-circle">
                        <Icon
                          className="achievement-icon"
                          strokeWidth={1.35}
                        />
                      </div>
                    </div>

                    <span className="achievement-number">{number}</span>
                  </div>

                  <div className="achievement-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })
          ) : (
            <p>No achievements available.</p>
          )}
        </div>

        <div className="achievements-cta achievement-reveal">
          <Link to="/achievements" className="achievements-button">
            Explore All Achievements
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}
