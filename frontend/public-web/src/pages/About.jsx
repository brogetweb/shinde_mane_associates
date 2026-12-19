
// // import SectionHeading from "../components/common/SectionHeading";
// // import useAboutContent from "../hooks/useAboutContent";

// // export default function About() {
// //   const { aboutContent, loading, error } = useAboutContent();

// //   if (loading) {
// //     return (
// //       <main className="inner-page">
// //         <section className="section-padding">
// //           <div className="section-container">
// //             <p>Loading About Us...</p>
// //           </div>
// //         </section>
// //       </main>
// //     );
// //   }

// //   if (error || !aboutContent) {
// //     return (
// //       <main className="inner-page">
// //         <section className="section-padding">
// //           <div className="section-container">
// //             <p>{error || "About content is unavailable."}</p>
// //           </div>
// //         </section>
// //       </main>
// //     );
// //   }

// //   return (
// //     <main className="inner-page about-page">

// //       {/* Page Hero */}
// //       <section className="page-hero">
// //         <div className="section-container">
// //           <span className="section-eyebrow">
// //             {aboutContent.eyebrow}
// //           </span>

// //           <h1>{aboutContent.firmName}</h1>

// //           <p>{aboutContent.heroDescription}</p>
// //         </div>
// //       </section>

// //       {/* About Our Firm */}
// //       <section className="section-padding">
// //         <div className="section-container about-page-grid">

// //           <div>
// //             <SectionHeading
// //               eyebrow="Our Story"
// //               title={aboutContent.aboutTitle}
// //             />
// //           </div>

// //           <div className="about-page-content">
// //             {aboutContent.aboutParagraphs?.map(
// //               (paragraph, index) => (
// //                 <p key={index}>{paragraph}</p>
// //               )
// //             )}
// //           </div>

// //         </div>
// //       </section>

// //       {/* Our Legal Approach */}
// //       <section className="values-section section-padding">
// //         <div className="section-container">

// //           <SectionHeading
// //             light
// //             eyebrow="Our Approach"
// //             title={aboutContent.approachTitle}
// //             description={aboutContent.approachDescription}
// //           />

// //           <div className="about-values">
// //             {aboutContent.approachPoints?.map(
// //               (point, index) => (
// //                 <article key={index}>
// //                   <h3>{point.title}</h3>
// //                   <p>{point.description}</p>
// //                 </article>
// //               )
// //             )}
// //           </div>

// //         </div>
// //       </section>

// //       {/* Our Practice Areas */}
// //       <section className="section-padding">
// //         <div className="section-container">

// //           <SectionHeading
// //             eyebrow="What We Do"
// //             title={aboutContent.practiceAreasTitle}
// //             description={aboutContent.practiceAreasDescription}
// //           />

// //           <div className="about-values">
// //             {aboutContent.practiceAreas?.map(
// //               (area, index) => (
// //                 <article key={index}>
// //                   <h3>
// //                     {String(index + 1).padStart(2, "0")}
// //                   </h3>
// //                   <p>{area}</p>
// //                 </article>
// //               )
// //             )}
// //           </div>

// //         </div>
// //       </section>

// //       {/* Vision and Mission */}
// //       <section className="section-padding team-secondary-section">
// //         <div className="section-container">

// //           <div className="about-page-grid">

// //             <div>
// //               <SectionHeading
// //                 eyebrow="Our Vision"
// //                 title={aboutContent.visionTitle}
// //               />
// //               <p>{aboutContent.vision}</p>
// //             </div>

// //             <div>
// //               <SectionHeading
// //                 eyebrow="Our Mission"
// //                 title={aboutContent.missionTitle}
// //               />
// //               <p>{aboutContent.mission}</p>
// //             </div>

// //           </div>

// //         </div>
// //       </section>

// //       {/* Why Choose Us */}
// //       <section className="section-padding">
// //         <div className="section-container">

// //           <SectionHeading
// //             eyebrow="Why Choose Us"
// //             title={aboutContent.whyChooseTitle}
// //           />

// //           <div className="about-values">
// //             {aboutContent.whyChoose?.map(
// //               (item, index) => (
// //                 <article key={index}>
// //                   <h3>
// //                     {String(index + 1).padStart(2, "0")}
// //                   </h3>
// //                   <p>{item}</p>
// //                 </article>
// //               )
// //             )}
// //           </div>

// //         </div>
// //       </section>

// //       {/* Our Commitment */}
// //       <section className="values-section section-padding">
// //         <div className="section-container">

// //           <SectionHeading
// //             light
// //             eyebrow="Our Commitment"
// //             title={aboutContent.commitmentTitle}
// //           />

// //           <div className="about-page-content">
// //             <p>{aboutContent.commitment}</p>

// //             <h3>{aboutContent.closingLine}</h3>
// //           </div>

// //         </div>
// //       </section>

// //     </main>
// //   );
// // }


// import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Scale,
//   Quote,
//   ArrowUpRight,
//   Compass,
//   Target,
//   ShieldCheck,
//   Landmark,
// } from "lucide-react";
// import SectionHeading from "../components/common/SectionHeading";
// import useAboutContent from "../hooks/useAboutContent";
// import useCourts from "../hooks/useCourts";

// export default function About() {
//   const { aboutContent, loading, error } = useAboutContent();
//   const {
//     courts,
//     loading: courtsLoading,
//     error: courtsError,
//   } = useCourts();

//   const aboutSectionRef = useRef(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const el = aboutSectionRef.current;
//     if (!el || loading) return;

//     if (
//       !("IntersectionObserver" in window) ||
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     ) {
//       setIsVisible(true);
//       return;
//     }

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.12 }
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [loading, aboutContent]);

//   if (loading) {
//     return (
//       <main className="inner-page about-page practice-page">
//         <section className="about-section about-visible">
//           <div className="about-container">
//             <p className="about-description">Loading About Us...</p>
//           </div>
//         </section>
//       </main>
//     );
//   }

//   if (error || !aboutContent) {
//     return (
//       <main className="inner-page about-page practice-page">
//         <section className="about-section about-visible">
//           <div className="about-container">
//             <p className="about-description">
//               {error || "About content is unavailable."}
//             </p>
//           </div>
//         </section>
//       </main>
//     );
//   }

//   const data = aboutContent?.data || aboutContent || {};
//   const firmName =
//     data.firmName || aboutContent.title || "Adv. Shinde & Mane Associates";
//   const aboutParagraphs = Array.isArray(data.aboutParagraphs)
//     ? data.aboutParagraphs
//     : [];
//   const approachPoints = Array.isArray(data.approachPoints)
//     ? data.approachPoints
//     : [];
//   const practiceAreas = Array.isArray(data.practiceAreas)
//     ? data.practiceAreas
//     : [];
//   const whyChoose = Array.isArray(data.whyChoose) ? data.whyChoose : [];
//   const courtItems = Array.isArray(courts?.items) ? courts.items : [];

//   const principles = [
//     data.vision
//       ? {
//           icon: Compass,
//           title: data.visionTitle || "Our Vision",
//           description: data.vision,
//         }
//       : null,
//     data.mission
//       ? {
//           icon: Target,
//           title: data.missionTitle || "Our Mission",
//           description: data.mission,
//         }
//       : null,
//     data.commitment
//       ? {
//           icon: ShieldCheck,
//           title: data.commitmentTitle || "Our Commitment",
//           description: data.commitment,
//         }
//       : null,
//   ].filter(Boolean);

//   return (
//     <main className="inner-page about-page practice-page">
//       {/* Primary About Section */}
//       <section
//         className={`about-section ${isVisible ? "about-visible" : ""}`}
//         ref={aboutSectionRef}
//       >
//         <div
//           className="about-decoration about-decoration-one"
//           aria-hidden="true"
//         />
//         <div
//           className="about-decoration about-decoration-two"
//           aria-hidden="true"
//         />

//         <div className="about-container">
//           <div className="about-left">
//             <div className="about-welcome">
//               <Scale size={18} />
//               <span>{data.eyebrow || "ABOUT US"}</span>
//             </div>

//             <h1 className="about-title">
//               {data.aboutTitle || "About Our Firm"}
//               <span>{firmName}</span>
//             </h1>

//             <div className="about-title-line">
//               <span />
//             </div>

//             <p className="about-description">
//               {aboutParagraphs[0] ||
//                 data.heroDescription ||
//                 "A legal practice guided by integrity, informed strategy, and a commitment to meaningful representation."}
//             </p>

//             {(data.tagline || data.closingLine) && (
//               <div className="about-quote">
//                 <Quote size={24} className="about-quote-mark" />
//                 <p>{data.tagline || data.closingLine}</p>
//               </div>
//             )}

//             <Link to="/contact" className="about-button">
//               <span>Consult Our Firm</span>
//               <span className="about-button-arrow">
//                 <ArrowUpRight size={16} />
//               </span>
//             </Link>
//           </div>

//           <div className="about-right">
//             <div className="about-principles">
//               {principles.map((item, idx) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     className="about-principle"
//                     key={item.title}
//                     style={{ "--delay": `${0.25 + idx * 0.12}s` }}
//                   >
//                     <div className="about-principle-icon">
//                       <Icon size={20} strokeWidth={1.6} />
//                     </div>
//                     <div className="about-principle-content">
//                       <h3>{item.title}</h3>
//                       <p>{item.description}</p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="about-portrait">
//               <div
//                 className="about-portrait-decoration"
//                 aria-hidden="true"
//               >
//                 <Landmark size={22} strokeWidth={1.5} />
//               </div>

//               <div className="about-portrait-image">
//                 <img
//                   src="/images/about-office.jpg"
//                   alt={firmName}
//                   loading="lazy"
//                 />
//               </div>

//               <div className="about-portrait-overlay">
//                 <span>{firmName}</span>
//                 <small>{data.eyebrow || "LEGAL COUNSEL & LITIGATION"}</small>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Additional Story Paragraphs & Legal Approach */}
//       <section className="practice-main-section">
//         <div className="practice-main-container">
//           {aboutParagraphs.length > 1 && (
//             <div className="practice-main-heading">
//               <div className="practice-main-eyebrow">
//                 <span />
//                 <span>OUR STORY</span>
//                 <span />
//               </div>

//               <h2>
//                 Scope &amp; <em>Representation</em>
//               </h2>

//               {aboutParagraphs.slice(1).map((paragraph, index) => (
//                 <p key={index}>{paragraph}</p>
//               ))}
//             </div>
//           )}

//           <div className="practice-main-heading">
//             <div className="practice-main-eyebrow">
//               <span />
//               <span>OUR APPROACH</span>
//               <span />
//             </div>

//             <h2>
//               {data.approachTitle || "Our Legal Approach"}
//             </h2>

//             {data.approachDescription && <p>{data.approachDescription}</p>}
//           </div>

//           {approachPoints.length > 0 && (
//             <div className="practice-main-grid">
//               {approachPoints.map((point, index) => (
//                 <article className="practice-main-card" key={index}>
//                   <div className="practice-main-card-top">
//                     <span className="practice-main-number">
//                       {String(index + 1).padStart(2, "0")}
//                     </span>
//                     <div className="practice-main-icon">
//                       <Scale size={22} strokeWidth={1.5} />
//                     </div>
//                   </div>

//                   <h3>{point.title}</h3>
//                   <p>{point.description}</p>

//                   <Link to="/contact" className="practice-main-link">
//                     <span>Discuss Your Matter</span>
//                     <ArrowUpRight size={16} />
//                   </Link>
//                 </article>
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Practice Areas
//       {practiceAreas.length > 0 && (
//         <section className="practice-main-section">
//           <div className="practice-main-container">
//             <div className="practice-main-heading">
//               <div className="practice-main-eyebrow">
//                 <span />
//                 <span>WHAT WE DO</span>
//                 <span />
//               </div>

//               <h2>
//                 {data.practiceAreasTitle || "Our Practice Areas"}
//               </h2>

//               {data.practiceAreasDescription && (
//                 <p>{data.practiceAreasDescription}</p>
//               )}
//             </div>

//             <div className="practice-main-grid">
//               {practiceAreas.map((area, index) => (
//                 <article className="practice-main-card" key={index}>
//                   <div className="practice-main-card-top">
//                     <span className="practice-main-number">
//                       {String(index + 1).padStart(2, "0")}
//                     </span>
//                     <div className="practice-main-icon">
//                       <Landmark size={22} strokeWidth={1.5} />
//                     </div>
//                   </div>

//                   <h3>{area}</h3>

//                   <Link to="/contact" className="practice-main-link">
//                     <span>Enquire About Matter</span>
//                     <ArrowUpRight size={16} />
//                   </Link>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>
//       )} */}

//       {/* Why Choose Us */}
//       {whyChoose.length > 0 && (
//         <section className="practice-main-section">
//           <div className="practice-main-container">
//             <div className="practice-main-heading">
//               <div className="practice-main-eyebrow">
//                 <span />
//                 <span>WHY CHOOSE US</span>
//                 <span />
//               </div>

//               <h2>
//                 {data.whyChooseTitle || "Why Choose Adv. Shinde & Mane Associates?"}
//               </h2>
//             </div>

//             <div className="practice-main-grid">
//               {whyChoose.map((item, index) => (
//                 <article className="practice-main-card" key={index}>
//                   <div className="practice-main-card-top">
//                     <span className="practice-main-number">
//                       {String(index + 1).padStart(2, "0")}
//                     </span>
//                     <div className="practice-main-icon">
//                       <ShieldCheck size={22} strokeWidth={1.5} />
//                     </div>
//                   </div>

//                   <p>{item}</p>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Courts and Authorities */}
//       {!courtsLoading && !courtsError && courtItems.length > 0 && (
//         <section className="section-padding courts-section">
//           <div className="section-container">
//             <SectionHeading
//               eyebrow={courts?.eyebrow}
//               title={courts?.title}
//               description={courts?.description}
//             />

//             <div className="courts-grid">
//               {courtItems.map((court, index) => (
//                 <div className="court-item" key={index}>
//                   <span className="court-number">
//                     {String(index + 1).padStart(2, "0")}
//                   </span>
//                   <span>{court}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Commitment & Closing Line */}
//       {(data.commitment || data.closingLine) && (
//         <section className="practice-main-section">
//           <div className="practice-main-container">
//             <div className="practice-main-heading">
//               <div className="practice-main-eyebrow">
//                 <span />
//                 <span>OUR COMMITMENT</span>
//                 <span />
//               </div>

//               <h2>
//                 {data.commitmentTitle || "Our Commitment"}
//               </h2>

//               {data.commitment && <p>{data.commitment}</p>}
//               {data.closingLine && (
//                 <p className="commitment-highlight">{data.closingLine}</p>
//               )}
//             </div>
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }



import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Scale,
  ShieldCheck,
  MessagesSquare,
  Landmark,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Target,
} from "lucide-react";

import useAboutContent from "../hooks/useAboutContent";
// import WhyChooseUs from "./WhyChooseUs/WhyChooseUs";


const approachIcons = [Search, Scale, ShieldCheck, MessagesSquare, Landmark];

export default function About() {
  const { aboutContent, loading, error } = useAboutContent();

  const aboutRef = useRef(null);
  const approachRef = useRef(null);
  const practiceRef = useRef(null);

  const [activeApproach, setActiveApproach] = useState(0);
  const [activePractice, setActivePractice] = useState(0);
  const [visiblePractice, setVisiblePractice] = useState(3);
  const [practicePaused, setPracticePaused] = useState(false);

  const practiceAreas = Array.isArray(aboutContent?.practiceAreas)
    ? aboutContent.practiceAreas
    : [];

  // Responsive practice slider
  useEffect(() => {
    const updateVisiblePractice = () => {
      if (window.innerWidth <= 600) {
        setVisiblePractice(1);
      } else if (window.innerWidth <= 950) {
        setVisiblePractice(2);
      } else {
        setVisiblePractice(3);
      }
    };

    updateVisiblePractice();

    window.addEventListener("resize", updateVisiblePractice);

    return () => {
      window.removeEventListener("resize", updateVisiblePractice);
    };
  }, []);

  // Automatic practice slider
  useEffect(() => {
    if (practicePaused || practiceAreas.length <= visiblePractice) {
      return;
    }

    const interval = setInterval(() => {
      setActivePractice((current) =>
        current >= practiceAreas.length - visiblePractice ? 0 : current + 1,
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [practicePaused, visiblePractice, practiceAreas.length]);

  // Keep slider position valid when backend data changes
  useEffect(() => {
    setActivePractice((current) =>
      Math.min(current, Math.max(0, practiceAreas.length - visiblePractice)),
    );
  }, [practiceAreas.length, visiblePractice]);

  // Scroll reveal
  useEffect(() => {
    if (loading || !aboutContent) return;

    const sections = [
      aboutRef.current,
      approachRef.current,
      practiceRef.current,
    ].filter(Boolean);

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) =>
        section.classList.add("main-page-about-visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("main-page-about-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [loading, aboutContent]);

  if (loading) {
    return (
      <main className="inner-page">
        <section className="section-padding">
          <div className="section-container">
            <p>Loading About Us...</p>
          </div>
        </section>
      </main>
    );
  }

  if (error || !aboutContent) {
    return (
      <main className="inner-page">
        <section className="section-padding">
          <div className="section-container">
            <p>{error || "About content is unavailable."}</p>
          </div>
        </section>
      </main>
    );
  }

  const previousPractice = () => {
    setActivePractice((current) =>
      current <= 0
        ? Math.max(0, practiceAreas.length - visiblePractice)
        : current - 1,
    );
  };

  const nextPractice = () => {
    setActivePractice((current) =>
      current >= practiceAreas.length - visiblePractice ? 0 : current + 1,
    );
  };

  return (
    <>
      <main className="inner-page about-page">
        {/* ABOUT HERO */}
        {/* ABOUT HERO */}
        <section className="about-page-hero">
          <div className="about-page-hero-overlay" />

          <div className="about-page-hero-decoration" />

          <div className="about-page-hero-inner">
            {aboutContent.eyebrow && (
              <span className="about-page-hero-eyebrow">
                {aboutContent.eyebrow}
              </span>
            )}

            <h1 className="about-page-hero-title">{aboutContent.firmName}</h1>

            {aboutContent.heroDescription && (
              <p className="about-page-hero-description">
                {aboutContent.heroDescription}
              </p>
            )}

            <span className="about-page-hero-line" />
          </div>
        </section>

        {/* OUR STORY / ABOUT OUR FIRM */}
        <section className="main-page-about-section" ref={aboutRef}>
          <div className="main-page-about-container">
            <div className="main-page-about-visual">
              <div className="main-page-about-main-image">
                <img
                  src="/images/about-main.jpg"
                  alt={aboutContent.firmName || "Our law firm"}
                />
              </div>

              <div className="main-page-about-secondary-image">
                <img
                  src="/images/about-secondary.jpg"
                  alt="Legal consultation"
                />
              </div>

              <div className="main-page-about-brand-seal">
                <div className="main-page-about-seal-inner">
                  <Scale size={30} />
                </div>
              </div>

              <span className="main-page-about-image-decoration" />
            </div>

            <div className="main-page-about-content">
              <span className="main-page-about-eyebrow">
                <span />
                Our Story
              </span>

              <h2 className="main-page-about-title">
                {aboutContent.aboutTitle}
              </h2>

              <div className="main-page-about-description">
                {aboutContent.aboutParagraphs?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="main-page-about-bottom-line">
                <span />
              </div>
            </div>
          </div>
        </section>

        {/* OUR APPROACH */}
        <section className="main-page-approach-section" ref={approachRef}>
          <div className="main-page-approach-container">
            <div className="main-page-approach-heading">
              <span className="main-page-approach-eyebrow">
                <span />
                Our Approach
                <span />
              </span>

              <h2>{aboutContent.approachTitle}</h2>

              {aboutContent.approachDescription && (
                <p>{aboutContent.approachDescription}</p>
              )}
            </div>

            <div className="main-page-approach-list">
              {aboutContent.approachPoints?.map((point, index) => {
                const Icon = approachIcons[index % approachIcons.length];

                const isActive = activeApproach === index;

                return (
                  <button
                    type="button"
                    key={point.id || index}
                    className={`main-page-approach-item ${
                      isActive ? "approach-active" : ""
                    }`}
                    style={{ "--approach-index": index + 1 }}
                    onMouseEnter={() => setActiveApproach(index)}
                    onFocus={() => setActiveApproach(index)}
                    onClick={() => setActiveApproach(index)}
                    aria-expanded={isActive}
                  >
                    <span className="main-page-approach-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="main-page-approach-icon">
                      <Icon size={29} strokeWidth={1.5} />
                    </span>

                    <span className="main-page-approach-item-content">
                      <span className="main-page-approach-title">
                        {point.title}
                      </span>

                      <span
                        className="main-page-approach-description"
                        aria-hidden={!isActive}
                      >
                        {point.description}
                      </span>
                    </span>

                    <span className="main-page-approach-arrow">
                      <span />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="main-page-approach-footer">
              <span />
              <p>INTEGRITY IN EVERY ACTION. EXCELLENCE IN EVERY MATTER.</p>
              <span />
            </div>
          </div>
        </section>

        {/* OUR PRACTICE AREAS */}
        {practiceAreas.length > 0 && (
          <section className="main-page-practice-section" ref={practiceRef}>
            <div className="main-page-practice-container">
              <div className="main-page-practice-heading">
                <span className="main-page-practice-eyebrow">
                  <span />
                  What We Do
                  <span />
                </span>

                <h2>{aboutContent.practiceAreasTitle}</h2>

                {aboutContent.practiceAreasDescription && (
                  <p>{aboutContent.practiceAreasDescription}</p>
                )}
              </div>

              <div
                className="main-page-practice-slider"
                onMouseEnter={() => setPracticePaused(true)}
                onMouseLeave={() => setPracticePaused(false)}
                onFocus={() => setPracticePaused(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setPracticePaused(false);
                  }
                }}
              >
                <div className="main-page-practice-slider-top">
                  <span>
                    {String(activePractice + 1).padStart(2, "0")}
                    {" / "}
                    {String(practiceAreas.length).padStart(2, "0")}
                  </span>

                  <div className="main-page-practice-controls">
                    <button
                      type="button"
                      onClick={previousPractice}
                      aria-label="Previous practice area"
                    >
                      <ArrowLeft size={19} />
                    </button>

                    <button
                      type="button"
                      onClick={nextPractice}
                      aria-label="Next practice area"
                    >
                      <ArrowRight size={19} />
                    </button>
                  </div>
                </div>

                <div className="main-page-practice-viewport">
                  <div
                    className="main-page-practice-track"
                    style={{
                      transform: `translateX(-${
                        activePractice * (100 / visiblePractice)
                      }%)`,
                    }}
                  >
                    {practiceAreas.map((area, index) => {
                      const areaTitle =
                        typeof area === "string" ? area : area?.title || "";

                      const areaDescription =
                        typeof area === "object" ? area?.description : "";

                      return (
                        <div
                          className="main-page-practice-slide"
                          key={area?.id || index}
                          style={{
                            flex: `0 0 ${100 / visiblePractice}%`,
                          }}
                        >
                          <article className="main-page-practice-card">
                            <div className="main-page-practice-card-top">
                              <span className="main-page-practice-number">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="main-page-practice-card-icon">
                                <Scale size={27} strokeWidth={1.4} />
                              </span>
                            </div>

                            <div className="main-page-practice-card-content">
                              <h3>{areaTitle}</h3>

                              {areaDescription && <p>{areaDescription}</p>}
                            </div>

                            <div className="main-page-practice-card-bottom">
                              <span />
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="main-page-practice-slider-footer">
                  <div className="main-page-practice-progress">
                    <span
                      style={{
                        width: `${
                          ((activePractice + visiblePractice) /
                            practiceAreas.length) *
                          100
                        }%`,
                      }}
                    />
                  </div>

                  <span>
                    {Math.min(
                      activePractice + visiblePractice,
                      practiceAreas.length,
                    )}{" "}
                    of {practiceAreas.length}
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* VISION AND MISSION */}
        <section className="about-vision-mission-section">
          <div className="about-vision-mission-container">
            <article className="about-vision-mission-item">
              <div className="about-vision-mission-top">
                <span className="about-vision-mission-icon">
                  <Eye size={27} />
                </span>
                <span className="about-vision-mission-number">01</span>
              </div>

              <span className="about-vision-mission-label">Our Vision</span>

              <h2>{aboutContent.visionTitle}</h2>

              <p>{aboutContent.vision}</p>
            </article>

            <article className="about-vision-mission-item">
              <div className="about-vision-mission-top">
                <span className="about-vision-mission-icon">
                  <Target size={27} />
                </span>
                <span className="about-vision-mission-number">02</span>
              </div>

              <span className="about-vision-mission-label">Our Mission</span>

              <h2>{aboutContent.missionTitle}</h2>

              <p>{aboutContent.mission}</p>
            </article>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        {/* {aboutContent.whyChoose?.length > 0 && (
          <section className="section-padding">
            <div className="section-container">
              <WhyChooseUs
                title={aboutContent.whyChooseTitle}
                items={aboutContent.whyChoose}
              />
            </div>
          </section>
        )} */}

        {/* OUR COMMITMENT */}
        <section className="commitment-section">
          <div className="commitment-overlay">
            <div className="commitment-container">
              <div className="commitment-content">
                <span className="commitment-eyebrow">Our Commitment</span>

                <h2>{aboutContent.commitmentTitle}</h2>

                {aboutContent.commitment && (
                  <p className="commitment-description">
                    {aboutContent.commitment}
                  </p>
                )}

                {aboutContent.closingLine && (
                  <p className="commitment-tagline">
                    {aboutContent.closingLine}
                  </p>
                )}

                <Link to="/ContactUs" className="commitment-button">
                  <span>Contact Us</span>
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}