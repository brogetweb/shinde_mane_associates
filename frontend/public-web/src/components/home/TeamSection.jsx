
// // import { Link } from "react-router-dom";
// // import SectionHeading from "../common/SectionHeading";
// // import TeamCard from "../cards/TeamCard";
// // import { teamData } from "../../data/teamData";

// // export default function TeamSection() {
// //   return (
// //     <section className="team-section section-padding">
// //       <div className="section-container">

// //         <SectionHeading
// //           eyebrow="Our People"
// //           title="People behind the practice."
// //           description="A team driven by preparation, professional responsibility and a shared commitment to legal excellence."
// //         />

// //         <div className="team-grid">
// //           {teamData.lawyers.map((member) => (
// //             <TeamCard
// //               key={member.id}
// //               member={member}
// //             />
// //           ))}
// //         </div>

// //         <Link to="/team" className="text-link">
// //           Meet our team →
// //         </Link>

// //       </div>
// //     </section>
// //   );
// // }


// // for api calling 
// import { Link } from "react-router-dom";
// import SectionHeading from "../common/SectionHeading";
// import TeamCard from "../cards/TeamCard";
// import useTeamMembers from "../../hooks/useTeamMembers";

// export default function TeamSection() {
//   const { teamMembers, loading, error } = useTeamMembers();

//   return (
//     <section className="team-section section-padding">
//       <div className="section-container">

//         <SectionHeading
//           eyebrow="Our People"
//           title="People behind the practice."
//           description="A team driven by preparation, professional responsibility and a shared commitment to legal excellence."
//         />

//         {loading ? (
//           <p>Loading team members...</p>
//         ) : error ? (
//           <p>{error}</p>
//         ) : teamMembers.lawyers.length === 0 ? (
//           <p>No team members available.</p>
//         ) : (
//           <div className="team-grid">
//             {teamMembers.lawyers.map((member) => (
//               <TeamCard
//                 key={member.id}
//                 member={member}
//               />
//             ))}
//           </div>
//         )}

//         <Link to="/team" className="text-link">
//           Meet our team →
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
  BriefcaseBusiness,
} from "lucide-react";
import useTeamMembers from "../../hooks/useTeamMembers";

export default function TeamSection() {
  const { teamMembers, loading, error } = useTeamMembers();

  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);

  const members = teamMembers?.lawyers || [];
  const maxIndex = Math.max(0, members.length - visibleCount);
  const safeActiveIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 580) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 900) {
        setVisibleCount(2);
      } else if (window.innerWidth <= 1150) {
        setVisibleCount(3);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  useEffect(() => {
    const viewport = sectionRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    const measureTrack = () => {
      const firstCard = track.querySelector(".people-card");
      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;
      const trackStyle = window.getComputedStyle(track);
      const gap = parseFloat(trackStyle.columnGap) || 0;

      setStep(cardWidth + gap);
    };

    measureTrack();

    const resizeObserver = new ResizeObserver(measureTrack);
    resizeObserver.observe(viewport);

    return () => resizeObserver.disconnect();
  }, [visibleCount, members.length]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 4000);

    return () => window.clearInterval(interval);
  }, [paused, maxIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || loading) return;

    const elements = section.querySelectorAll(".people-reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) => element.classList.add("people-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("people-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [loading, members.length]);

  const previousSlide = () => {
    setActiveIndex((current) => (current <= 0 ? maxIndex : current - 1));
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  return (
    <section
      className="people-section"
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
      <div className="people-container">
        <div className="people-heading people-reveal">
          <div className="people-heading-content">
            <span className="people-eyebrow">
              <span />
              Our People
            </span>

            <h2>People behind the practice.</h2>

            <p>
              A team driven by preparation, professional responsibility and a
              shared commitment to legal excellence.
            </p>
          </div>

          <Link to="/team" className="people-more-link">
            Meet our team
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="people-slider people-reveal">
          {loading ? (
            <p>Loading team members...</p>
          ) : error ? (
            <p>{error}</p>
          ) : members.length > 0 ? (
            <>
              <div className="people-slider-viewport">
                <div
                  className="people-track"
                  ref={trackRef}
                  style={{
                    transform: `translate3d(-${safeActiveIndex * step}px, 0, 0)`,
                  }}
                >
                  {members.map((member) => {
                    const details = member.data || {};
                    const name =
                      details.name || member.name || member.title || "";
                    const roleText =
                      details.role ||
                      details.designation ||
                      details.position ||
                      member.role ||
                      "Advocate";
                    // const image = details.image || member.image || "";
                     const image = member?.image || member?.photo || member?.avatar;

const imageUrl = image
  ? image.startsWith("http")
    ? image
    : `http://localhost:5000${image.startsWith("/") ? image : `/${image}`}`
  : "";

                    return (
                      <article
                        className="people-card"
                        key={member._id || member.id}
                      >
                        <div className="people-card-image">
                          {imageUrl && (
                            <img src={imageUrl} 
                            alt={name} 
                            loading="lazy" />
                          )}

                          <div className="people-card-overlay">
                            <span className="people-overlay-line" />

                            <h3>{name}</h3>

                            <p>{roleText}</p>

                            <span className="people-profile-label">
                              Professional Profile
                            </span>

                            <div className="people-social">
                              <span aria-hidden="true">
                                <BriefcaseBusiness size={17} />
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="people-card-info">
                          <h3>{name}</h3>
                          <p>{roleText}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div className="people-slider-controls">
                <div className="people-slider-progress">
                  <span
                    style={{
                      width: `${
                        ((safeActiveIndex + 1) / (maxIndex + 1)) * 100
                      }%`,
                    }}
                  />
                </div>

                <div className="people-slider-arrows">
                  <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous attorneys"
                    className="people-arrow"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next attorneys"
                    className="people-arrow"
                  >
                    <ArrowRight size={19} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p>No team members available.</p>
          )}
        </div>
      </div>
    </section>
  );
}
