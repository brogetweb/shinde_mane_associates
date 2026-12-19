
// import { Link } from "react-router-dom";
// import { ArrowLeft, ArrowUpRight } from "lucide-react";

// import SectionHeading from "../components/common/SectionHeading";
// import useAchievements from "../hooks/useAchievements";

// export default function Achievements() {
//   const { achievements, loading, error } = useAchievements();

//   if (loading) {
//     return (
//       <main className="achievements-page section-padding">
//         <div className="section-container">
//           <p>Loading achievements...</p>
//         </div>
//       </main>
//     );
//   }

//   if (error) {
//     return (
//       <main className="achievements-page section-padding">
//         <div className="section-container">
//           <p>{error}</p>
//         </div>
//       </main>
//     );
//   }

//   if (!achievements) {
//     return (
//       <main className="achievements-page section-padding">
//         <div className="section-container">
//           <p>No achievements available.</p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="achievements-page">

//       {/* PAGE HERO */}
//       <section className="achievements-hero section-padding">
//         <div className="section-container">

//           <Link to="/" className="text-link">
//             <ArrowLeft size={16} />
//             Back to Home
//           </Link>

//           <SectionHeading
//             eyebrow="Our Achievements"
//             title={achievements.tagline || "Our Commitment. Our Dedication. Our Achievements."}
//             description={achievements.introduction?.[0] || ""}
//           />

//           {achievements.introduction?.slice(1).map((paragraph, index) => (
//             <p key={index} className="achievements-introduction">
//               {paragraph}
//             </p>
//           ))}

//         </div>
//       </section>

//       {/* PROFESSIONAL HIGHLIGHTS */}
//       {achievements.highlights?.length > 0 && (
//         <section className="achievements-highlights section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Our Professional Journey"
//               title="Professional Highlights"
//               description="Our achievements reflect our dedication to legal excellence and effective representation."
//             />

//             <div className="achievements-highlights-grid">
//               {achievements.highlights.map((item, index) => (
//                 <article
//                   className="achievement-preview-card"
//                   key={item.title || index}
//                 >
//                   <span className="achievement-number">
//                     {String(index + 1).padStart(2, "0")}
//                   </span>

//                   <h3>{item.title}</h3>
//                   <p>{item.description}</p>
//                 </article>
//               ))}
//             </div>

//           </div>
//         </section>
//       )}

//       {/* CASE EXPERIENCE */}
//       <section className="achievements-detail-section section-padding">
//         <div className="section-container">

//           <SectionHeading
//             eyebrow="Our Legal Experience"
//             title={achievements.caseExperienceTitle || "Achievements & Case Experience"}
//             description={achievements.caseExperienceIntroduction || ""}
//           />

//           {achievements.caseExperienceDescription && (
//             <p className="achievements-detail-description">
//               {achievements.caseExperienceDescription}
//             </p>
//           )}

//         </div>
//       </section>

//       {/* CRIMINAL LITIGATION */}
//       {achievements.criminalExperience?.length > 0 && (
//         <section className="achievements-detail-section section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Practice & Representation"
//               title={achievements.criminalTitle || "Criminal Litigation & Trial Experience"}
//             />

//             <div className="achievements-list">
//               {achievements.criminalExperience.map((item, index) => (
//                 <div className="achievements-list-item" key={index}>
//                   <span>{String(index + 1).padStart(2, "0")}</span>
//                   <p>{item}</p>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </section>
//       )}

//       {/* SPECIAL STATUTES */}
//       {achievements.specialStatutes?.length > 0 && (
//         <section className="achievements-detail-section section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Specialised Legal Matters"
//               title={achievements.specialStatutesTitle || "Special Statutes & Specialised Criminal Matters"}
//               description={achievements.specialStatutesIntroduction || ""}
//             />

//             <div className="achievements-list">
//               {achievements.specialStatutes.map((item, index) => (
//                 <div className="achievements-list-item" key={index}>
//                   <span>{String(index + 1).padStart(2, "0")}</span>
//                   <p>{item}</p>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </section>
//       )}

//       {/* CIVIL LITIGATION */}
//       {achievements.civilExperience?.length > 0 && (
//         <section className="achievements-detail-section section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Civil & Other Matters"
//               title={achievements.civilTitle || "Civil Litigation & Other Legal Matters"}
//             />

//             <div className="achievements-list">
//               {achievements.civilExperience.map((item, index) => (
//                 <div className="achievements-list-item" key={index}>
//                   <span>{String(index + 1).padStart(2, "0")}</span>
//                   <p>{item}</p>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </section>
//       )}

//       {/* COURTROOM EXPERIENCE */}
//       {achievements.courtroomDescription?.length > 0 && (
//         <section className="achievements-detail-section section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Our Advocacy"
//               title={achievements.courtroomTitle || "Courtroom Practice"}
//             />

//             <div className="achievements-list">
//               {achievements.courtroomDescription.map((item, index) => (
//                 <div className="achievements-list-item" key={index}>
//                   <span>{String(index + 1).padStart(2, "0")}</span>
//                   <p>{item}</p>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </section>
//       )}

//       {/* VISION */}
//       {achievements.vision && (
//         <section className="achievements-vision-section section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Looking Ahead"
//               title={achievements.visionTitle || "Our Vision of Success"}
//               description={achievements.vision}
//             />

//           </div>
//         </section>
//       )}

//       <section className="achievements-contact-link section-padding">
//         <div className="section-container">
//           <h2>Looking for Dedicated Legal Representation?</h2>
//           <p>Connect with our team to discuss your legal requirements.</p>

//           <Link to="/contact" className="text-link">
//             Contact Our Firm
//             <ArrowUpRight size={16} />
//           </Link>
//         </div>
//       </section>

//     </main>
//   );
// }

 

import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  UsersRound,
  Scale,
  ShieldCheck,
  Handshake,
  Gavel,
  Landmark,
} from "lucide-react";

import SectionHeading from "../components/common/SectionHeading";
import useAchievements from "../hooks/useAchievements";
import { useEffect, useRef } from "react";

export default function Achievements() {
  const { achievements, loading, error } = useAchievements();

  // SAFE BACKEND DATA
  const specialStatutes = achievements?.specialStatutes ?? [];

  // Keep one group here.
  // The JSX below duplicates it for seamless animation.
  const statuteSliderItems = specialStatutes;

  const statuteIcons = [
    Gavel,
    ShieldCheck,
    Landmark,
    Scale,
    BriefcaseBusiness,
    Award,
  ];

  const civilExperienceRef = useRef(null);
  useEffect(() => {
    const section = civilExperienceRef.current;

    if (!section) return;

    const items = section.querySelectorAll(".civil-proceeding-item");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => {
        item.classList.add("civil-item-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("civil-item-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [achievements?.civilExperience]);

  const advocacyRef = useRef(null);

  useEffect(() => {
    const section = advocacyRef.current;

    if (!section) return;

    const items = section.querySelectorAll(".advocacy-item");

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("advocacy-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("advocacy-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [achievements?.courtroomDescription]);

  const visionRef = useRef(null);
  const visionContactRef = useRef(null);

  useEffect(() => {
    const elements = [
      ...(visionRef.current
        ? visionRef.current.querySelectorAll(".vision-reveal")
        : []),
      ...(visionContactRef.current
        ? visionContactRef.current.querySelectorAll(".vision-cta-reveal")
        : []),
    ];

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("vision-is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vision-is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [achievements?.vision, achievements?.visionTitle]);

  const criminalExperienceRef = useRef(null);

  const highlightsRef = useRef(null);

  useEffect(() => {
    if (loading || !achievements?.highlights?.length) return;

    const section = highlightsRef.current;
    if (!section) return;

    const cards = section.querySelectorAll(".achievement-highlight-card");

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [loading, achievements?.highlights]);

  const legalExperienceRef = useRef(null);

  useEffect(() => {
    const section = legalExperienceRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(
      ".legal-experience-heading, " +
        ".legal-experience-intro, " +
        ".legal-experience-visual, " +
        ".legal-experience-details",
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("legal-experience-visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("legal-experience-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = criminalExperienceRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(".criminal-timeline-item");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("criminal-timeline-visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("criminal-timeline-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [achievements?.criminalExperience]);

  if (loading) {
    return (
      <main className="achievements-page section-padding">
        <div className="section-container">
          <p>Loading achievements...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="achievements-page section-padding">
        <div className="section-container">
          <p>{error}</p>
        </div>
      </main>
    );
  }

  if (!achievements) {
    return (
      <main className="achievements-page section-padding">
        <div className="section-container">
          <p>No achievements available.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="achievements-page">
      {/* PAGE HERO */}
      <section className="achievements-hero">
        <div className="achievements-hero-container">
          {/* LEFT CONTENT */}
          <div className="achievements-hero-content">
            {/* <Link to="/" className="achievements-back-link">
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link> */}

            <div className="achievements-hero-eyebrow">
              <span className="achievements-eyebrow-icon">
                <ArrowUpRight size={19} />
              </span>
              <span>Our Achievements</span>
            </div>

            <h1 className="achievements-hero-title">
              {achievements.tagline ||
                "Our Commitment. Our Dedication. Our Achievements."}
            </h1>

            {achievements.introduction?.[0] && (
              <p className="achievements-hero-description">
                {achievements.introduction[0]}
              </p>
            )}

            <span className="achievements-hero-dot" />

            {/* Numbered introduction */}
            {achievements.introduction?.length > 1 && (
              <div className="achievements-hero-points">
                {achievements.introduction.slice(1).map((paragraph, index) => (
                  <article className="achievements-hero-point" key={index}>
                    <span className="achievements-hero-point-number">
                      {String(index + 1).padStart(2, "0")}.
                    </span>

                    <p>{paragraph}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT VISUAL */}
          <div className="achievements-hero-visual">
            {/* Decorative background */}
            <span className="achievements-visual-decoration" />

            {/* Main image */}
            <div className="achievements-main-image">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=90"
                alt="Professional legal workspace"
              />
            </div>

            {/* Gold highlights panel */}
            {achievements.highlights?.length > 0 && (
              <div className="achievements-stats-panel">
                {achievements.highlights.slice(0, 2).map((item, index) => (
                  <article
                    className="achievements-stat-item"
                    key={item.title || index}
                  >
                    <span className="achievements-stat-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{item.title}</h3>

                    {item.description && <p>{item.description}</p>}
                  </article>
                ))}
              </div>
            )}

            {/* Secondary image */}
            <div className="achievements-secondary-image">
              <img
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=90"
                alt="Legal books and justice"
              />
            </div>

            {/* Decorative dots */}
            <span className="achievements-hero-dots" />
          </div>
        </div>
      </section>

      {/* PROFESSIONAL HIGHLIGHTS */}
      {achievements.highlights?.length > 0 && (
        <section className="achievement-highlights-section" ref={highlightsRef}>
          <div className="achievement-highlights-container">
            {/* SECTION HEADING */}
            <div className="achievement-highlights-heading">
              <div className="achievement-heading-content">
                <span className="achievement-section-eyebrow">
                  <span className="achievement-eyebrow-line"></span>
                  WHY CHOOSE US
                </span>

                <h2>
                  Our Professional <span>Achievements</span>
                </h2>
              </div>

              <div className="achievement-heading-description">
                <p>
                  Our achievements reflect our dedication to legal excellence,
                  professional integrity, and effective representation. Every
                  milestone represents our commitment to delivering reliable
                  legal solutions and protecting our clients' interests.
                </p>

                <Link to="/ContactUs" className="achievement-contact-button">
                  <span>Contact Now</span>
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            {/* HIGHLIGHTS GRID */}
            <div className="achievement-highlights-grid">
              {achievements.highlights.map((item, index) => {
                const icons = [
                  Award,
                  BriefcaseBusiness,
                  UsersRound,
                  Scale,
                  ShieldCheck,
                  Handshake,
                ];

                const Icon = icons[index % icons.length];

                return (
                  <article
                    className="achievement-highlight-card"
                    key={item.title || index}
                    style={{
                      "--card-index": index,
                    }}
                  >
                    {/* CARD TOP */}
                    <div className="achievement-card-top">
                      <span className="achievement-card-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="achievement-card-icon">
                        <Icon size={27} strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* CARD CONTENT */}
                    <div className="achievement-card-content">
                      <h3>{item.title}</h3>

                      <p>{item.description}</p>
                    </div>

                    {/* CARD BOTTOM */}
                    <div className="achievement-card-bottom">
                      <span className="achievement-card-line"></span>

                      <ArrowUpRight
                        size={19}
                        className="achievement-card-arrow"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* OUR LEGAL EXPERIENCE */}
      {achievements && (
        <section className="legal-experience-section" ref={legalExperienceRef}>
          <div className="legal-experience-container">
            {/* EXPERIENCE CONTENT */}
            <div className="legal-experience-main">
              {/* LEFT PANEL */}
              <div className="legal-experience-visual">
                <div className="legal-experience-watermark">
                  <Scale size={150} strokeWidth={0.65} />
                </div>

                <span className="legal-experience-visual-number">01</span>

                <div className="legal-experience-visual-content">
                  <span>OUR LEGAL EXPERIENCE</span>

                  <h3>
                    Knowledge.
                    <br />
                    Strategy.
                    <br />
                    Representation.
                  </h3>

                  <div className="legal-experience-visual-rule"></div>

                  <p>{achievements.caseExperienceIntroduction || ""}</p>
                </div>

                <span className="legal-experience-visual-corner"></span>
              </div>

              {/* RIGHT PANEL */}
              <div className="legal-experience-details">
                <div className="legal-experience-detail-heading">
                  <span>OUR PROFESSIONAL JOURNEY</span>

                  {/* BACKEND TITLE */}
                  <h3>{achievements.caseExperienceTitle || ""}</h3>
                </div>

                <div className="legal-experience-detail-divider"></div>

                {/* BACKEND DESCRIPTION */}
                <div className="legal-experience-description">
                  <span className="legal-experience-description-mark">"</span>

                  <p>{achievements.caseExperienceDescription || ""}</p>
                </div>

                <div className="legal-experience-bottom">
                  <span>MANE, SHINDE & ASSOCIATES</span>

                  <span className="legal-experience-bottom-line"></span>

                  <span>PROFESSIONAL EXCELLENCE</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CRIMINAL LITIGATION & TRIAL EXPERIENCE */}
      {achievements.criminalExperience?.length > 0 && (
        <section
          className="criminal-timeline-section"
          ref={criminalExperienceRef}
        >
          <div className="criminal-timeline-container">
            {/* SECTION HEADER */}
            <div className="criminal-timeline-header">
              <div className="criminal-timeline-title">
                <span className="criminal-timeline-eyebrow">
                  <span className="criminal-eyebrow-line"></span>
                  PRACTICE & REPRESENTATION
                </span>

                <h2>
                  {achievements.criminalTitle ||
                    "Criminal Litigation & Trial Experience"}
                </h2>
              </div>

              <div className="criminal-timeline-intro">
                <p>
                  Our criminal litigation practice is guided by thorough
                  preparation, strategic legal representation and a commitment
                  to protecting the rights and interests of our clients.
                </p>

                <Link to="/ContactUs" className="criminal-contact-button">
                  Contact Now
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            {/* TIMELINE */}
            <div className="criminal-timeline">
              {achievements.criminalExperience.map((item, index) => {
                const icons = [Gavel, ShieldCheck, Landmark, Scale];

                const Icon = icons[index % icons.length];

                return (
                  <article
                    className="criminal-timeline-item"
                    key={`${index}-${item}`}
                    style={{
                      "--timeline-index": index,
                    }}
                  >
                    {/* ICON MARKER */}
                    <div className="criminal-timeline-marker">
                      <span className="criminal-marker-ring">
                        <Icon size={22} strokeWidth={1.6} />
                      </span>
                    </div>

                    {/* ITEM CONTENT */}
                    <div className="criminal-timeline-content">
                      <span className="criminal-item-label">
                        LEGAL PRACTICE
                      </span>

                      <div className="criminal-item-line"></div>

                      <p>{item}</p>

                      <span className="criminal-item-decoration">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* BOTTOM DECORATION */}
            <div className="criminal-timeline-footer">
              <span>STRATEGIC ADVOCACY</span>
              <span className="criminal-footer-line"></span>
              <span>PROFESSIONAL COMMITMENT</span>
            </div>
          </div>
        </section>
      )}

      {/* SPECIAL STATUTES */}
      {specialStatutes.length > 0 && (
        <section className="special-statutes-section">
          <div className="special-statutes-container">
            {/* SECTION HEADER */}
            <div className="special-statutes-header">
              <div className="special-statutes-heading">
                <span className="special-statutes-eyebrow">
                  <span className="special-statutes-eyebrow-line"></span>
                  SPECIALISED LEGAL MATTERS
                </span>

                <h2>
                  {achievements.specialStatutesTitle ||
                    "Special Statutes & Specialised Criminal Matters"}
                </h2>
              </div>

              <div className="special-statutes-intro">
                <p>{achievements.specialStatutesIntroduction || ""}</p>

                <span className="special-statutes-intro-decoration">
                  LEGAL KNOWLEDGE · STRATEGIC REPRESENTATION
                </span>
              </div>
            </div>

            {/* AUTO SLIDER */}
            <div className="special-statutes-slider">
              <div className="special-statutes-track">
                {/* FIRST GROUP */}
                <div className="special-statutes-group">
                  {statuteSliderItems.map((item, index) => {
                    const Icon = statuteIcons[index % statuteIcons.length];

                    return (
                      <article
                        className="special-statute-card"
                        key={`first-${index}`}
                      >
                        <div className="special-statute-card-top">
                          <div className="special-statute-icon">
                            <Icon size={27} strokeWidth={1.5} />
                          </div>

                          <span className="special-statute-card-label">
                            SPECIALISED PRACTICE
                          </span>
                        </div>

                        <div className="special-statute-card-content">
                          <h3>{item}</h3>
                          <span className="special-statute-card-line"></span>
                        </div>

                        <div className="special-statute-card-bottom">
                          <span>LEGAL REPRESENTATION</span>

                          <ArrowUpRight
                            size={20}
                            className="special-statute-arrow"
                          />
                        </div>

                        <span className="special-statute-card-watermark">
                          <Scale size={100} strokeWidth={0.7} />
                        </span>
                      </article>
                    );
                  })}
                </div>

                {/* DUPLICATE GROUP FOR SEAMLESS SLIDING */}
                <div className="special-statutes-group" aria-hidden="true">
                  {statuteSliderItems.map((item, index) => {
                    const Icon = statuteIcons[index % statuteIcons.length];

                    return (
                      <article
                        className="special-statute-card"
                        key={`second-${index}`}
                      >
                        <div className="special-statute-card-top">
                          <div className="special-statute-icon">
                            <Icon size={27} strokeWidth={1.5} />
                          </div>

                          <span className="special-statute-card-label">
                            SPECIALISED PRACTICE
                          </span>
                        </div>

                        <div className="special-statute-card-content">
                          <h3>{item}</h3>
                          <span className="special-statute-card-line"></span>
                        </div>

                        <div className="special-statute-card-bottom">
                          <span>LEGAL REPRESENTATION</span>

                          <ArrowUpRight
                            size={20}
                            className="special-statute-arrow"
                          />
                        </div>

                        <span className="special-statute-card-watermark">
                          <Scale size={100} strokeWidth={0.7} />
                        </span>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SLIDER FOOTER */}
            <div className="special-statutes-footer">
              <span>OUR SPECIALISED PRACTICE AREAS</span>

              <span className="special-statutes-footer-line"></span>

              <span>PROFESSIONAL EXCELLENCE</span>
            </div>
          </div>
        </section>
      )}

      {/* CIVIL LITIGATION & OTHER LEGAL PROCEEDINGS */}
      <section className="civil-proceedings-section" ref={civilExperienceRef}>
        <div className="civil-proceedings-container">
          {/* SECTION HEADING */}
          <div className="civil-proceedings-heading">
            <SectionHeading
              eyebrow="Civil & Other Matters"
              title={
                achievements?.civilTitle ||
                "Civil Litigation & Other Legal Matters"
              }
            />
          </div>

          {/* BACKEND CONTENT */}
          {Array.isArray(achievements?.civilExperience) &&
          achievements.civilExperience.length > 0 ? (
            <div className="civil-proceedings-timeline">
              <span className="civil-timeline-line"></span>
              <span className="civil-timeline-progress"></span>

              {achievements.civilExperience.map((item, index) => {
                const content =
                  typeof item === "string"
                    ? item
                    : (item?.title ?? item?.name ?? item?.description ?? "");

                if (!content) return null;

                return (
                  <div
                    className={`civil-proceeding-item ${
                      index % 2 === 0 ? "civil-item-left" : "civil-item-right"
                    }`}
                    key={item?._id || item?.id || index}
                    style={{
                      "--civil-item-index": index,
                    }}
                  >
                    <div className="civil-proceeding-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <span className="civil-proceeding-dot"></span>

                    <div className="civil-proceeding-content">
                      <span className="civil-proceeding-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <p>{content}</p>

                      <span className="civil-proceeding-underline"></span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="civil-proceedings-empty">
              No civil litigation information available.
            </p>
          )}
        </div>
      </section>

      {/* OUR ADVOCACY */}
      {Array.isArray(achievements?.courtroomDescription) &&
        achievements.courtroomDescription.length > 0 && (
          <section className="our-advocacy-section" ref={advocacyRef}>
            <div className="advocacy-container">
              {/* EDITORIAL HEADING */}
              <div className="advocacy-heading">
                <div className="advocacy-heading-left">
                  <span className="advocacy-eyebrow">
                    <span className="advocacy-eyebrow-line"></span>
                    OUR ADVOCACY
                  </span>

                  <h2>{achievements.courtroomTitle || "Our Advocacy"}</h2>
                </div>

                <div className="advocacy-heading-decoration">
                  <span className="advocacy-decoration-number">
                    {String(achievements.courtroomDescription.length).padStart(
                      2,
                      "0",
                    )}
                  </span>
                </div>
              </div>

              {/* ADVOCACY CONTENT */}
              <div className="advocacy-content">
                <span className="advocacy-vertical-line"></span>

                {achievements.courtroomDescription.map((item, index) => {
                  const content =
                    typeof item === "string"
                      ? item
                      : (item?.title ?? item?.name ?? item?.description ?? "");

                  if (!content) return null;

                  return (
                    <div
                      className={`advocacy-item ${
                        index % 2 === 0
                          ? "advocacy-item-left"
                          : "advocacy-item-right"
                      }`}
                      key={item?._id || item?.id || index}
                      style={{
                        "--advocacy-index": index,
                      }}
                    >
                      <div className="advocacy-item-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <span className="advocacy-timeline-dot"></span>

                      <div className="advocacy-item-text">
                        <span className="advocacy-small-number">
                          / {String(index + 1).padStart(2, "0")}
                        </span>

                        <p>{content}</p>

                        <span className="advocacy-item-line"></span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* BOTTOM DECORATION */}
              <div className="advocacy-bottom">
                <span className="advocacy-bottom-line"></span>
                <span className="advocacy-bottom-count">
                  {String(achievements.courtroomDescription.length).padStart(
                    2,
                    "0",
                  )}
                </span>
              </div>
            </div>
          </section>
        )}

      {/* OUR VISION */}
      {achievements?.vision && (
        <section className="our-vision-section" ref={visionRef}>
          <div className="vision-orbit vision-orbit-one"></div>
          <div className="vision-orbit vision-orbit-two"></div>
          <div className="vision-orbit vision-orbit-three"></div>

          <div className="vision-container">
            {/* TOP LABEL */}
            <div className="vision-topline vision-reveal">
              <span className="vision-eyebrow">
                <span className="vision-eyebrow-mark"></span>
                LOOKING AHEAD
              </span>

              <span className="vision-topline-number">01 / VISION</span>
            </div>

            {/* MAIN CONTENT */}
            <div className="vision-main-content">
              <div className="vision-title-wrap vision-reveal">
                <span className="vision-background-letter">V</span>

                <h2>{achievements.visionTitle || "Our Vision of Success"}</h2>
              </div>

              <div className="vision-description-wrap vision-reveal">
                <span className="vision-quote-mark">“</span>

                <p>{achievements.vision}</p>

                <span className="vision-description-line"></span>
              </div>
            </div>

            {/* BOTTOM DETAIL */}
            <div className="vision-bottom-line vision-reveal">
              <span></span>
              <span className="vision-bottom-symbol">✦</span>
              <span></span>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT CTA */}
      <section className="vision-contact-section" ref={visionContactRef}>
        <div className="vision-contact-decoration vision-contact-decoration-one"></div>
        <div className="vision-contact-decoration vision-contact-decoration-two"></div>

        <div className="vision-contact-container">
          <div className="vision-contact-top vision-cta-reveal">
            <span className="vision-contact-eyebrow">
              <span></span>
              CONNECT WITH OUR FIRM
            </span>

            <span className="vision-contact-index">02 / CONTACT</span>
          </div>

          <div className="vision-contact-main">
            <div className="vision-contact-heading vision-cta-reveal">
              <h2>
                Looking for Dedicated
                <span> Legal Representation?</span>
              </h2>
            </div>

            <div className="vision-contact-bottom vision-cta-reveal">
              <p>Connect with our team to discuss your legal requirements.</p>

              <Link to="/contact" className="vision-contact-link">
                <span>Contact Our Firm</span>

                <span className="vision-contact-link-icon">
                  <ArrowUpRight size={22} />
                </span>
              </Link>
            </div>
          </div>

          <div className="vision-contact-footer vision-cta-reveal">
            <span></span>
          </div>
        </div>
      </section>
    </main>
  );
}