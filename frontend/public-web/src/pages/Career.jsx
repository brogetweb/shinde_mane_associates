
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   GraduationCap,
//   BriefcaseBusiness,
//   Scale,
//   Users,
//   BookOpen,
//   Landmark,
//   Mail,
//   Phone,
// } from "lucide-react";

// import SectionHeading from "../components/common/SectionHeading";
// import useCareer from "../hooks/useCareer";
// import CareerApplicationForm from "../career/CareerApplicationForm";

// const careerIcons = [
//   BriefcaseBusiness,
//   GraduationCap,
//   Users,
//   Scale,
// ];

// const whyIcons = [
//   BookOpen,
//   Users,
//   Landmark,
//   BriefcaseBusiness,
//   GraduationCap,
// ];

// export default function Career() {
//   const { career, loading, error } = useCareer();

//   if (loading) {
//     return (
//       <main className="career-page">
//         <div className="career-status">
//           Loading career opportunities...
//         </div>
//       </main>
//     );
//   }

//   if (error) {
//     return (
//       <main className="career-page">
//         <div className="career-status">{error}</div>
//       </main>
//     );
//   }

//   if (!career) {
//     return (
//       <main className="career-page">
//         <div className="career-status">
//           Career information is currently unavailable.
//         </div>
//       </main>
//     );
//   }

//   const careerPath = career.careerPath || [];
//   const opportunities = career.opportunities || [];
//   const benefits = career.whyWorkWithUs || [];

//   return (
//     <main className="career-page">

//       {/* HERO */}
//       <section className="career-hero section-padding">
//         <div className="section-container career-hero-content">

//           <span className="career-eyebrow">
//             {career.eyebrow || "BUILD YOUR LEGAL CAREER"}
//           </span>

//           <h1>
//             {career.title || "Shape Your Future in the Legal Profession"}
//           </h1>

//           <p>{career.description}</p>

//           <a href="#career-opportunities" className="career-primary-btn">
//             Explore Opportunities
//             <ArrowUpRight size={18} />
//           </a>

//         </div>
//       </section>

//       {/* CAREER PATHWAY */}
//       {careerPath.length > 0 && (
//         <section className="career-path-section section-padding">
//           <div className="section-container">

//             <SectionHeading
//               eyebrow="Your Professional Journey"
//               title={career.careerPathTitle || "Career Options"}
//               description="Explore the educational pathway and professional opportunities available in the legal field."
//             />

//             <div className="career-path">

//               {careerPath.map((step, index) => (
//                 <div className="career-path-step" key={step.title || index}>

//                   <div className="career-path-card">
//                     <span className="career-path-number">
//                       {String(index + 1).padStart(2, "0")}
//                     </span>

//                     <GraduationCap size={25} />

//                     <h3>{step.title}</h3>

//                     {step.subtitle && (
//                       <p>{step.subtitle}</p>
//                     )}
//                   </div>

//                   {step.branches?.length > 0 && (
//                     <div className="career-branches">

//                       {step.branches.map((branch, branchIndex) => (
//                         <div className="career-branch" key={branch.title}>
//                           <div className="career-branch-card">
//                             <h4>{branch.title}</h4>

//                             {branch.next?.map((nextItem, nextIndex) => (
//                               <div
//                                 className="career-branch-next"
//                                 key={nextIndex}
//                               >
//                                 <ArrowRight size={15} />
//                                 <span>{nextItem}</span>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       ))}

//                     </div>
//                   )}

//                   {index !== careerPath.length - 1 && (
//                     <div className="career-path-connector">
//                       <span />
//                     </div>
//                   )}

//                 </div>
//               ))}

//             </div>

//           </div>
//         </section>
//       )}

//       {/* CAREER OPPORTUNITIES */}
//       <section
//         className="career-opportunities-section section-padding"
//         id="career-opportunities"
//       >
//         <div className="section-container">

//           <SectionHeading
//             eyebrow="Join Our Team"
//             title={career.opportunitiesTitle || "Explore Career Opportunities"}
//             description={career.opportunitiesDescription || ""}
//           />

//           <div className="career-opportunities-grid">

//             {opportunities.map((item, index) => {
//               const Icon = careerIcons[index % careerIcons.length];

//               return (
//                 <article className="career-opportunity-card" key={item.title}>
//                   <div className="career-opportunity-top">
//                     <div className="career-opportunity-icon">
//                       <Icon size={25} />
//                     </div>

//                     {item.type && (
//                       <span className="career-opportunity-type">
//                         {item.type}
//                       </span>
//                     )}
//                   </div>

//                   <h3>{item.title}</h3>

//                   <p>{item.description}</p>

//                   <a href="#career-contact" className="career-card-link">
//                     Enquire Now
//                     <ArrowUpRight size={16} />
//                   </a>
//                 </article>
//               );
//             })}

//           </div>

//         </div>
//       </section>

//       {/* WHY WORK WITH US */}
//       <section className="career-why-section section-padding">
//         <div className="section-container">

//           <div className="career-why-heading">
//             <span className="career-eyebrow">
//               WHY JOIN OUR FIRM?
//             </span>

//             <h2>
//               {career.whyWorkTitle || "Why Work With Us?"}
//             </h2>

//             <p>
//               {career.whyWorkSubtitle ||
//                 "You don't have to wait for a decade to do interesting work."}
//             </p>
//           </div>

//           <div className="career-benefits-grid">

//             {benefits.map((item, index) => {
//               const Icon = whyIcons[index % whyIcons.length];

//               return (
//                 <article className="career-benefit-card" key={item.title}>
//                   <div className="career-benefit-icon">
//                     <Icon size={24} />
//                   </div>

//                   <span className="career-benefit-number">
//                     {String(index + 1).padStart(2, "0")}
//                   </span>

//                   <h3>{item.title}</h3>
//                   <p>{item.description}</p>
//                 </article>
//               );
//             })}

//           </div>

//         </div>
//       </section>

//       {/* CONTACT */}
//       <CareerApplicationForm/>

//     </main>
//   );
// }

// // working fine for oppournity 
// import { useState } from "react";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   GraduationCap,
//   BriefcaseBusiness,
//   Scale,
//   Users,
//   BookOpen,
//   Landmark,
// } from "lucide-react";

// import useCareer from "../hooks/useCareer";
// import CareerApplicationForm from "../career/CareerApplicationForm";


// const careerIcons = [
//   BriefcaseBusiness,
//   GraduationCap,
//   Users,
//   Scale,
// ];

// const whyIcons = [
//   BookOpen,
//   Users,
//   Landmark,
//   BriefcaseBusiness,
//   GraduationCap,
// ];

// const romanStages = ["I", "II", "III", "IV", "V", "VI"];

// export default function Career() {
//   const { career, loading, error } = useCareer();
//   const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);

//   if (loading) {
//     return (
//       <main className="cp-page">
//         <div className="cp-status">
//           <p>Loading career opportunities...</p>
//         </div>
//       </main>
//     );
//   }

//   if (error) {
//     return (
//       <main className="cp-page">
//         <div className="cp-status">
//           <p>{error}</p>
//         </div>
//       </main>
//     );
//   }

//   if (!career) {
//     return (
//       <main className="cp-page">
//         <div className="cp-status">
//           <p>Career information is currently unavailable.</p>
//         </div>
//       </main>
//     );
//   }

//   const careerPath = Array.isArray(career.careerPath) ? career.careerPath : [];
//   const opportunities = Array.isArray(career.opportunities)
//     ? career.opportunities
//     : [];
//   const benefits = Array.isArray(career.whyWorkWithUs)
//     ? career.whyWorkWithUs
//     : [];

//   const safeRoleIdx =
//     opportunities.length > 0
//       ? Math.min(selectedRoleIdx, opportunities.length - 1)
//       : 0;
//   const activeRole = opportunities[safeRoleIdx];
//   const ActiveRoleIcon = careerIcons[safeRoleIdx % careerIcons.length];

//   return (
//     <main className="cp-page">
//       {/* =========================================
//           1. HERO
//       ========================================= */}
//       <section className="cp-hero">
//         <div className="cp-container cp-hero-inner">
//           <div className="cp-eyebrow">
//             <span className="cp-eyebrow-line" />
//             <span>{career.eyebrow || "BUILD YOUR LEGAL CAREER"}</span>
//             <span className="cp-eyebrow-line" />
//           </div>

//           <h1>
//             {career.title || "Shape Your Future in the Legal Profession"}
//           </h1>

//           {career.description && (
//             <p className="cp-hero-desc">{career.description}</p>
//           )}

//           <div className="cp-hero-actions">
//             <a href="#cp-opportunities" className="cp-btn-gold">
//               <span>Explore Opportunities</span>
//               <ArrowUpRight size={16} />
//             </a>
//             {careerPath.length > 0 && (
//               <a href="#cp-options" className="cp-btn-ghost">
//                 <span>Career Options</span>
//               </a>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* =========================================
//           2. CAREER OPTIONS — DARK WINE ARCHITECTURAL COLUMNS
//       ========================================= */}
//       {careerPath.length > 0 && (
//         <section className="cp-options-section" id="cp-options">
//           <div className="cp-container">
//             <div className="cp-options-top">
//               <div>
//                 <span className="cp-kicker-gold">YOUR PROFESSIONAL JOURNEY</span>
//                 <h2>{career.careerPathTitle || "Career Options"}</h2>
//               </div>
//               <p>
//                 A structured progression through legal education, bar
//                 apprenticeship, and specialized chambers practice.
//               </p>
//             </div>

//             <div className="cp-arch-columns">
//               {careerPath.map((step, index) => (
//                 <div
//                   className="cp-arch-col"
//                   style={{ "--col-i": index }}
//                   key={step.title || index}
//                 >
//                   <div className="cp-arch-numeral">
//                     {romanStages[index] || String(index + 1).padStart(2, "0")}
//                   </div>

//                   <div className="cp-arch-meta">
//                     <GraduationCap size={17} strokeWidth={1.75} />
//                     <span>STAGE {String(index + 1).padStart(2, "0")}</span>
//                   </div>

//                   <h3>{step.title}</h3>

//                   {step.subtitle && (
//                     <p className="cp-arch-sub">{step.subtitle}</p>
//                   )}

//                   {Array.isArray(step.branches) && step.branches.length > 0 && (
//                     <div className="cp-arch-branches">
//                       {step.branches.map((branch, bIdx) => (
//                         <div
//                           className="cp-arch-branch"
//                           key={branch.title || bIdx}
//                         >
//                           <h4>{branch.title}</h4>
//                           {Array.isArray(branch.next) &&
//                             branch.next.map((nextItem, nIdx) => (
//                               <div className="cp-arch-next" key={nIdx}>
//                                 <ArrowRight size={13} />
//                                 <span>{nextItem}</span>
//                               </div>
//                             ))}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* =========================================
//           3. CAREER OPPORTUNITIES — INTERACTIVE DOSSIER BOARD
//       ========================================= */}
//       {opportunities.length > 0 && activeRole && (
//         <section className="cp-opp-section" id="cp-opportunities">
//           <div className="cp-container">
//             <div className="cp-section-head">
//               <span className="cp-kicker">JOIN OUR CHAMBERS</span>
//               <h2>
//                 {career.opportunitiesTitle || "Explore Career Opportunities"}
//               </h2>
//               {career.opportunitiesDescription && (
//                 <p>{career.opportunitiesDescription}</p>
//               )}
//             </div>

//             <div className="cp-dossier-board">
//               <div
//                 className="cp-dossier-index"
//                 role="tablist"
//                 aria-label="Available opportunities"
//               >
//                 {opportunities.map((item, index) => {
//                   const Icon = careerIcons[index % careerIcons.length];
//                   const isSelected = safeRoleIdx === index;

//                   return (
//                     <button
//                       type="button"
//                       role="tab"
//                       aria-selected={isSelected}
//                       className={`cp-dossier-tab ${isSelected ? "is-selected" : ""}`}
//                       onClick={() => setSelectedRoleIdx(index)}
//                       onMouseEnter={() => setSelectedRoleIdx(index)}
//                       key={item.title || index}
//                     >
//                       <span className="cp-tab-num">
//                         {String(index + 1).padStart(2, "0")}
//                       </span>

//                       <span className="cp-tab-text">
//                         <strong>{item.title}</strong>
//                         {item.type && <small>{item.type}</small>}
//                       </span>

//                       <span className="cp-tab-icon">
//                         <Icon size={18} strokeWidth={1.7} />
//                       </span>
//                     </button>
//                   );
//                 })}
//               </div>

//               <article className="cp-dossier-sheet" key={safeRoleIdx}>
//                 <div className="cp-sheet-top">
//                   <div className="cp-sheet-crest">
//                     <ActiveRoleIcon size={25} strokeWidth={1.65} />
//                   </div>

//                   <div className="cp-sheet-meta">
//                     <span className="cp-sheet-code">
//                       CHAMBERS FOLIO · {String(safeRoleIdx + 1).padStart(2, "0")}
//                     </span>
//                     {activeRole.type && (
//                       <span className="cp-sheet-badge">{activeRole.type}</span>
//                     )}
//                   </div>
//                 </div>

//                 <h3>{activeRole.title}</h3>
//                 <p>{activeRole.description}</p>

//                 <div className="cp-sheet-footer">
//                   <a href="#cp-apply" className="cp-sheet-apply-btn">
//                     <span>Apply for this Role</span>
//                     <ArrowUpRight size={16} />
//                   </a>
//                 </div>
//               </article>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* =========================================
//           4. WHY WORK WITH US — EDITORIAL MANIFESTO BANDS
//       ========================================= */}
//       {benefits.length > 0 && (
//         <section className="cp-why-section" id="cp-why">
//           <div className="cp-container cp-why-layout">
//             <div className="cp-why-statement">
//               <span className="cp-kicker">WHY JOIN OUR FIRM?</span>
//               <h2>{career.whyWorkTitle || "Why Work With Us?"}</h2>
//               <p>
//                 {career.whyWorkSubtitle ||
//                   "You don't have to wait for a decade to do interesting work."}
//               </p>
//               <div className="cp-why-rule" />
//               <a href="#cp-apply" className="cp-why-link">
//                 <span>Begin Your Application</span>
//                 <ArrowUpRight size={16} />
//               </a>
//             </div>

//             <div className="cp-why-bands">
//               {benefits.map((item, index) => {
//                 const Icon = whyIcons[index % whyIcons.length];

//                 return (
//                   <div
//                     className="cp-why-band"
//                     style={{ "--band-i": index }}
//                     key={item.title || index}
//                   >
//                     <div className="cp-band-left">
//                       <span className="cp-band-num">
//                         {String(index + 1).padStart(2, "0")}
//                       </span>
//                       <span className="cp-band-icon">
//                         <Icon size={19} strokeWidth={1.7} />
//                       </span>
//                     </div>

//                     <div className="cp-band-body">
//                       <h3>{item.title}</h3>
//                       <p>{item.description}</p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* =========================================
//           5. APPLICATION FORM
//       ========================================= */}
//       <div id="cp-apply">
//         <CareerApplicationForm />
//       </div>
//     </main>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GraduationCap,
  BriefcaseBusiness,
  Scale,
  Users,
  BookOpen,
  Landmark,
} from "lucide-react";

import useCareer from "../hooks/useCareer";
import CareerApplicationForm from "../career/CareerApplicationForm";

const careerIcons = [
  BriefcaseBusiness,
  GraduationCap,
  Users,
  Scale,
];

const whyIcons = [
  BookOpen,
  Users,
  Landmark,
  BriefcaseBusiness,
  GraduationCap,
];

export default function Career() {
  const { career, loading, error } = useCareer();
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const targets = root.querySelectorAll("[data-cp-reveal]");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [career]);

  if (loading) {
    return (
      <main className="cp-page">
        <div className="cp-status">
          <span className="cp-loader-ring" aria-hidden="true" />
          <p>Loading career opportunities...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="cp-page">
        <div className="cp-status">
          <p>{error}</p>
        </div>
      </main>
    );
  }

  if (!career) {
    return (
      <main className="cp-page">
        <div className="cp-status">
          <p>Career information is currently unavailable.</p>
        </div>
      </main>
    );
  }

  const careerPath = Array.isArray(career.careerPath) ? career.careerPath : [];
  const opportunities = Array.isArray(career.opportunities)
    ? career.opportunities
    : [];
  const benefits = Array.isArray(career.whyWorkWithUs)
    ? career.whyWorkWithUs
    : [];

  const safeRoleIdx =
    opportunities.length > 0
      ? Math.min(selectedRoleIdx, opportunities.length - 1)
      : 0;
  const activeRole = opportunities[safeRoleIdx];
  const ActiveRoleIcon = careerIcons[safeRoleIdx % careerIcons.length];

  return (
    <main className="cp-page" ref={pageRef}>
      {/* =========================================
          1. HERO
      ========================================= */}
      <section className="cp-hero">
        <div className="cp-container cp-hero-inner">
          {career.eyebrow && (
            <div className="cp-eyebrow cp-anim-hero-1">
              <span className="cp-eyebrow-line" />
              <span>{career.eyebrow}</span>
              <span className="cp-eyebrow-line" />
            </div>
          )}

          {career.title && <h1 className="cp-anim-hero-2">{career.title}</h1>}

          {career.description && (
            <p className="cp-hero-desc cp-anim-hero-3">{career.description}</p>
          )}

          <div className="cp-hero-actions cp-anim-hero-4">
            {opportunities.length > 0 && (
              <a href="#cp-opportunities" className="cp-btn-gold">
                <span>Explore Opportunities</span>
                <ArrowUpRight size={16} />
              </a>
            )}
            {careerPath.length > 0 && (
              <a href="#cp-options" className="cp-btn-ghost">
                <span>{career.careerPathTitle || "Career Options"}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* =========================================
          2. CAREER OPTIONS — CURVED LINEAGE TREE
      ========================================= */}
      {careerPath.length > 0 && (() => {
        const hasParallelAndHub = careerPath.length >= 3;
        const rootNode = careerPath[0];
        const sideNode = hasParallelAndHub ? careerPath[1] : null;
        const hubNode = hasParallelAndHub ? careerPath[2] : careerPath[1];
        const overflowSteps = hasParallelAndHub ? careerPath.slice(3) : [];

        const hubBranches = Array.isArray(hubNode?.branches)
          ? hubNode.branches
          : [];

        const overflowBranches = overflowSteps.map((step) => ({
          _id: step._id,
          title: step.title,
          next: Array.isArray(step.branches)
            ? step.branches.map((b) => b.title).filter(Boolean)
            : step.subtitle
            ? [step.subtitle]
            : [],
        }));

        const lowerBranches = [...hubBranches, ...overflowBranches];

        const pathwayVisual =
          career.careerPathImage || career.pathwayImage || "";
        const pathwayCaption =
          career.careerPathCaption ||
          career.pathwayCaption ||
          "Guided progression from foundational legal study and bar enrollment to specialized chambers practice, litigation, and judicial milestones.";

        return (
          <section
            className="cp-options-section cp-curved-panel cp-reveal-block"
            id="cp-options"
            data-cp-reveal
          >
            <div className="cp-aside-head">
              <span className="cp-kicker">PATHWAYS IN PRACTICE</span>
              <h2>{career.careerPathTitle || "Career Options"}</h2>
              {career.careerPathDescription && (
                <p>{career.careerPathDescription}</p>
              )}
            </div>

            <div className="cp-curved-tree">
              {/* 1. ROOT NODE */}
              {rootNode && (
                <div className="cp-ct-node cp-ct-root">
                  <h3>{rootNode.title}</h3>
                  {rootNode.subtitle && <p>{rootNode.subtitle}</p>}
                </div>
              )}

              {/* 2. CURVED SPLIT & CONVERGING LOOP (ROOT -> SIDE + HUB) */}
              {sideNode && (
                <div className="cp-ct-loop">
                  <svg
                    className="cp-ct-svg-top"
                    viewBox="0 0 260 64"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="cp-draw-path"
                      d="M 130 0 C 130 34, 42 28, 42 64"
                      fill="none"
                    />
                    <path
                      className="cp-draw-path"
                      d="M 130 0 C 130 34, 218 28, 218 64"
                      fill="none"
                    />
                  </svg>

                  <div className="cp-ct-loop-mid">
                    <span className="cp-ct-left-curve" aria-hidden="true" />
                    <div className="cp-ct-node cp-ct-side">
                      <h3>{sideNode.title}</h3>
                      {sideNode.subtitle && <p>{sideNode.subtitle}</p>}
                    </div>
                    <span className="cp-ct-right-curve" aria-hidden="true" />
                  </div>

                  <svg
                    className="cp-ct-svg-bot"
                    viewBox="0 0 260 64"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="cp-draw-path"
                      d="M 42 0 C 42 36, 130 30, 130 64"
                      fill="none"
                    />
                    <path
                      className="cp-draw-path"
                      d="M 218 0 C 218 36, 130 30, 130 64"
                      fill="none"
                    />
                  </svg>
                </div>
              )}

              {!sideNode && hubNode && (
                <svg
                  className="cp-ct-svg-single"
                  viewBox="0 0 100 44"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="cp-draw-path"
                    d="M 50 0 C 50 18, 50 26, 50 44"
                    fill="none"
                  />
                </svg>
              )}

              {/* 3. CENTRAL HUB (LL.B.) */}
              {hubNode && (
                <div className="cp-ct-hub-wrap">
                  <div className="cp-ct-hub">
                    <h2>{hubNode.title}</h2>
                  </div>
                  {hubNode.subtitle && (
                    <p className="cp-ct-hub-caption">{hubNode.subtitle}</p>
                  )}
                </div>
              )}

              {/* 4. CURVED BRANCHES & LEAVES */}
              {lowerBranches.length > 0 && (
                <div className="cp-ct-canopy">
                  <svg
                    className="cp-ct-svg-trunk"
                    viewBox="0 0 100 46"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="cp-draw-path"
                      d="M 50 0 C 50 20, 50 28, 50 46"
                      fill="none"
                    />
                  </svg>

                  <div className="cp-ct-branches">
                    {lowerBranches.map((branch, bIdx) => {
                      const nextList = Array.isArray(branch.next)
                        ? branch.next
                        : [];
                      const firstLeaf = nextList[0];
                      const subLeaves = nextList.slice(1);

                      return (
                        <div
                          className="cp-ct-branch"
                          style={{ "--branch-i": bIdx }}
                          key={branch._id || branch.title || bIdx}
                        >
                          <svg
                            className="cp-ct-svg-bough"
                            viewBox="0 0 120 34"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <path
                              className="cp-draw-path"
                              d="M 60 0 C 60 16, 60 18, 60 34"
                              fill="none"
                            />
                          </svg>

                          <div className="cp-ct-node cp-ct-branch-title">
                            <h4>{branch.title}</h4>
                          </div>

                          {firstLeaf && (
                            <>
                              <svg
                                className="cp-ct-svg-twig"
                                viewBox="0 0 80 28"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                              >
                                <path
                                  className="cp-draw-path"
                                  d="M 40 0 C 40 12, 40 16, 40 28"
                                  fill="none"
                                />
                              </svg>
                              <div className="cp-ct-node cp-ct-leaf">
                                <span>{firstLeaf}</span>
                              </div>
                            </>
                          )}

                          {subLeaves.length > 0 && (
                            <div className="cp-ct-twigs">
                              {subLeaves.map((leaf, lIdx) => (
                                <div className="cp-ct-twig-item" key={lIdx}>
                                  <svg
                                    className="cp-ct-svg-twig"
                                    viewBox="0 0 80 24"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                  >
                                    <path
                                      className="cp-draw-path"
                                      d="M 40 0 C 40 10, 40 14, 40 24"
                                      fill="none"
                                    />
                                  </svg>
                                  <div className="cp-ct-node cp-ct-leaf">
                                    <span>{leaf}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 5. POST-TREE CHAMBERS VISUAL OR GUIDANCE NOTE */}
            {pathwayVisual ? (
              <figure className="cp-ct-visual">
                <img
                  src={pathwayVisual}
                  alt={
                    career.careerPathTitle
                      ? `${career.careerPathTitle} chambers visual`
                      : "Legal career pathways visual"
                  }
                  loading="lazy"
                />
                <figcaption>{pathwayCaption}</figcaption>
              </figure>
            ) : (
              <div className="cp-ct-afterword">
                <p>{pathwayCaption}</p>
                <a href="#cp-apply" className="cp-ct-afterword-link">
                  <span>Speak With Chambers Regarding Your Path</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            )}
          </section>
        );
      })()}

      {/* =========================================
          3. CAREER OPPORTUNITIES — INTERACTIVE DOSSIER BOARD
      ========================================= */}
      {opportunities.length > 0 && activeRole && (
        <section
          className="cp-opp-section cp-reveal-block"
          id="cp-opportunities"
          data-cp-reveal
        >
          <div className="cp-container">
            <div className="cp-section-head">
              <span className="cp-kicker">OPEN TRACKS &amp; INTERNSHIPS</span>
              <h2>
                {career.opportunitiesTitle || "Explore Career Opportunities"}
              </h2>
              {career.opportunitiesDescription && (
                <p>{career.opportunitiesDescription}</p>
              )}
            </div>

            <div className="cp-dossier-board">
              <div
                className="cp-dossier-index"
                role="tablist"
                aria-label="Available opportunities"
              >
                {opportunities.map((item, index) => {
                  const Icon = careerIcons[index % careerIcons.length];
                  const isSelected = safeRoleIdx === index;

                  return (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`cp-dossier-tab ${isSelected ? "is-selected" : ""}`}
                      style={{ "--tab-i": index }}
                      onClick={() => setSelectedRoleIdx(index)}
                      onMouseEnter={() => setSelectedRoleIdx(index)}
                      key={item._id || item.title || index}
                    >
                      <span className="cp-tab-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="cp-tab-text">
                        <strong>{item.title}</strong>
                        {item.type && <small>{item.type}</small>}
                      </span>

                      <span className="cp-tab-icon">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <article className="cp-dossier-sheet cp-sheet-animate" key={safeRoleIdx}>
                <div className="cp-sheet-top">
                  <div className="cp-sheet-crest">
                    <ActiveRoleIcon size={25} strokeWidth={1.65} />
                  </div>

                  <div className="cp-sheet-meta">
                    <span className="cp-sheet-code">
                      CHAMBERS FOLIO · {String(safeRoleIdx + 1).padStart(2, "0")}
                    </span>
                    {activeRole.type && (
                      <span className="cp-sheet-badge">{activeRole.type}</span>
                    )}
                  </div>
                </div>

                <h3>{activeRole.title}</h3>
                <p>{activeRole.description}</p>

                <div className="cp-sheet-footer">
                  <a href="#cp-apply" className="cp-sheet-apply-btn">
                    <span>Apply for this Role</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* =========================================
          4. WHY WORK WITH US — MEDALLION PATHWAY GRID
      ========================================= */}
      {benefits.length > 0 && (
        <section
          className="career-why-section cp-reveal-block"
          id="cp-why"
          data-cp-reveal
        >
          <div className="career-why-container">
            <div className="career-why-heading">
              <span className="career-why-eyebrow">LIFE AT THE CHAMBERS</span>
              <h2>{career.whyWorkTitle || "Why Work With Us?"}</h2>
              {career.whyWorkSubtitle && <p>{career.whyWorkSubtitle}</p>}
              <span className="career-why-heading-line" />
            </div>

            <div className="career-why-grid">
              {benefits.map((item, index) => {
                const BenefitIcon = whyIcons[index % whyIcons.length];
                const stepNumber = String(index + 1).padStart(2, "0");

                return (
                  <article
                    className="career-why-item"
                    key={item._id || item.title || stepNumber}
                    style={{ "--item-index": index }}
                  >
                    <div className="career-why-icon-wrap">
                      <div className="career-why-icon-circle">
                        <BenefitIcon size={39} strokeWidth={1.35} />
                      </div>

                      <span className="career-why-number">{stepNumber}</span>
                    </div>

                    <div className="career-why-item-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="career-why-cta">
              <Link to="/ContactUs" className="career-why-button">
                <span>
                  {career.whyWorkButtonText || "Connect With Our Chambers"}
                </span>
                <span className="career-why-button-icon">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* =========================================
          5. APPLICATION FORM
      ========================================= */}
      <div id="cp-apply" className="cp-reveal-block" data-cp-reveal>
        <CareerApplicationForm />
      </div>
    </main>
  );
}
