
// import { Link } from "react-router-dom";
// import SectionHeading from "../common/SectionHeading";
// import { ArrowUpRight } from "lucide-react";
// import useInsights from "../../hooks/useInsights";

// export default function InsightsSection() {
//   const { insights, loading, error } = useInsights("blog");

//   const latestInsights = insights.slice(0, 3);

//   return (
//     <section className="insights-section section-padding">
//       <div className="section-container">

//         <SectionHeading
//           eyebrow="Perspectives"
//           title="Thoughts on law, business and the evolving legal landscape."
//         />

//         {loading && (
//           <p className="insights-message">
//             Loading insights...
//           </p>
//         )}

//         {!loading && error && (
//           <p className="insights-message error-message">
//             {error}
//           </p>
//         )}

//         {!loading && !error && (
//           <div className="insights-grid">
//             {latestInsights.length > 0 ? (
//               latestInsights.map((item) => {
//                 const details = item.data || {};

//                 return (
//                   <article className="insight-card" key={item._id}>
//                     {details.image && (
//                       <div className="insight-image">
//                         <img
//                           src={details.image}
//                           alt={item.title}
//                           loading="lazy"
//                         />
//                       </div>
//                     )}

//                     <div className="insight-card-content">
//                       <span className="insight-category">
//                         {details.category || "LEGAL PERSPECTIVE"}
//                       </span>

//                       <h3>{item.title}</h3>

//                       <p>
//                         {details.description ||
//                           details.excerpt ||
//                           details.summary ||
//                           ""}
//                       </p>

//                       <Link
//                         to="/insights"
//                         className="insight-link"
//                       >
//                         Read More
//                         <ArrowUpRight size={17} />
//                       </Link>
//                     </div>
//                   </article>
//                 );
//               })
//             ) : (
//               <p className="insights-message">
//                 No insights available yet.
//               </p>
//             )}
//           </div>
//         )}

//         <Link to="/insights" className="text-link">
//           View all insights →
//         </Link>

//       </div>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MessageCircle,
  UserRound,
} from "lucide-react";
import useInsights from "../../hooks/useInsights";
import { resolveMediaUrl } from "../../utils/mediaUrl";

export default function InsightsSection() {
  const { insights, loading, error } = useInsights("blog");

  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);

  const items = insights || [];
  const maxIndex = Math.max(0, items.length - visibleCount);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 620) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 1000) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = sectionRef.current;

    if (!track || !viewport) return;

    let frameId;

    const measureTrack = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const firstCard = track.querySelector(".blog-card");
        if (!firstCard) return;

        const cardWidth = firstCard.getBoundingClientRect().width;
        const trackStyle = window.getComputedStyle(track);
        const gap = parseFloat(trackStyle.columnGap) || 0;

        setStep(cardWidth + gap);
      });
    };

    measureTrack();

    const resizeObserver = new ResizeObserver(measureTrack);
    resizeObserver.observe(viewport);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, [visibleCount, items.length]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [paused, maxIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || loading) return;

    const elements = section.querySelectorAll(".blog-reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) => element.classList.add("blog-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("blog-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [loading, items.length]);

  const previousSlide = () => {
    setActiveIndex((current) => (current <= 0 ? maxIndex : current - 1));
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  return (
    <section
      className="blog-section"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      <div className="blog-container">
        <div className="blog-header blog-reveal">
          <div className="blog-heading-content">
            <span className="blog-eyebrow">Perspectives</span>
            <h2>Thoughts on law, business and the evolving legal landscape.</h2>
          </div>

          <div className="blog-navigation">
            <button
              type="button"
              className="blog-nav-button"
              onClick={previousSlide}
              aria-label="Previous articles"
              disabled={maxIndex === 0}
            >
              <ArrowLeft size={20} />
            </button>

            <button
              type="button"
              className="blog-nav-button"
              onClick={nextSlide}
              aria-label="Next articles"
              disabled={maxIndex === 0}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="blog-slider blog-reveal">
          {loading ? (
            <p className="blog-excerpt">Loading insights...</p>
          ) : error ? (
            <p className="blog-excerpt">{error}</p>
          ) : items.length > 0 ? (
            <div className="blog-slider-viewport">
              <div
                className="blog-track"
                ref={trackRef}
                style={{
                  transform: `translate3d(-${safeActiveIndex * step}px, 0, 0)`,
                }}
              >
                {items.map((item) => {
                  const details = item.data || {};
                  const excerpt =
                    details.description ||
                    details.excerpt ||
                    details.summary ||
                    "";

                  return (
                    <article className="blog-card" key={item._id}>
                      <Link
                        to="/insights"
                        className="blog-image-link"
                        aria-label={`Read More: ${item.title}`}
                      >
                        <div className="blog-card-image">
                          {details.image && (
                            <img
                              src={resolveMediaUrl(details.image)}
                              alt={item.title}
                              loading="lazy"
                            />
                          )}
                          <span className="blog-image-arrow">
                            <ArrowUpRight size={21} />
                          </span>
                        </div>
                      </Link>

                      <div className="blog-card-body">
                        <div className="blog-category">
                          {details.category || "LEGAL PERSPECTIVE"}
                        </div>

                        {(details.author ||
                          details.date ||
                          details.comments !== undefined) && (
                          <div className="blog-meta">
                            {details.author && (
                              <span>
                                <UserRound size={14} />
                                {details.author}
                              </span>
                            )}

                            {details.date && (
                              <span>
                                <CalendarDays size={14} />
                                {details.date}
                              </span>
                            )}

                            {details.comments !== undefined && (
                              <span>
                                <MessageCircle size={14} />
                                {details.comments}
                              </span>
                            )}
                          </div>
                        )}

                        <h3>
                          <Link to="/insights">{item.title}</Link>
                        </h3>

                        {excerpt && <p className="blog-excerpt">{excerpt}</p>}

                        <Link to="/insights" className="blog-read-more">
                          Read More
                          <ArrowUpRight size={17} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="blog-excerpt">No insights available yet.</p>
          )}
        </div>

        <div className="blog-slider-footer blog-reveal">
          <div className="blog-progress">
            <span
              style={{
                width: `${((safeActiveIndex + 1) / (maxIndex + 1)) * 100}%`,
              }}
            />
          </div>

          <Link to="/insights" className="blog-view-all">
            View all insights
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
