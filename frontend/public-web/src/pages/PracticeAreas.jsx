
// // // // // // for api calling 

// // // // // import SectionHeading from "../components/common/SectionHeading";
// // // // // import PracticeAreaCard from "../components/cards/PracticeAreaCard";
// // // // // import usePracticeAreas from "../hooks/usePracticeAreas";

// // // // // export default function PracticeAreas() {
// // // // //   const { practiceAreas, loading, error } = usePracticeAreas();

// // // // //   return (
// // // // //     <main className="inner-page">

// // // // //       {/* Page Hero */}
// // // // //       <section className="page-hero">
// // // // //         <div className="section-container">
// // // // //           <span className="section-eyebrow">
// // // // //             Our Expertise
// // // // //           </span>

// // // // //           <h1>Practice Areas</h1>

// // // // //           <p>
// // // // //             Adv. Shinde and Mane Associates provides comprehensive
// // // // //             legal services, professional legal consultation,
// // // // //             litigation, representation and legal advisory services
// // // // //             across a wide range of legal disciplines. The firm
// // // // //             represents individuals, families, businesses, companies,
// // // // //             institutions and organisations before various Courts,
// // // // //             Tribunals, Commissions, Government Authorities and
// // // // //             Revenue Authorities.
// // // // //           </p>

// // // // //           <p>
// // // // //             Our practice covers matters arising under Indian Central
// // // // //             and State laws, including civil, criminal, constitutional,
// // // // //             commercial, corporate, family, property, taxation, labour,
// // // // //             revenue and administrative laws.
// // // // //           </p>
// // // // //         </div>
// // // // //       </section>


// // // // //       {/* Practice Areas */}
// // // // //       <section className="section-padding">
// // // // //         <div className="section-container">

// // // // //           <SectionHeading
// // // // //             eyebrow="Legal Services"
// // // // //             title="Our areas of practice."
// // // // //             description="Explore the areas in which our firm provides legal assistance and representation."
// // // // //           />

// // // // //           <div className="practice-grid">

// // // // //             {loading ? (
// // // // //               <p>Loading practice areas...</p>
// // // // //             ) : error ? (
// // // // //               <p>{error}</p>
// // // // //             ) : practiceAreas.length > 0 ? (
// // // // //               practiceAreas.map((area, index) => (
// // // // //                 <PracticeAreaCard
// // // // //                   key={area.id}
// // // // //                   area={area}
// // // // //                   index={index}
// // // // //                 />
// // // // //               ))
// // // // //             ) : (
// // // // //               <p>No practice areas available at the moment.</p>
// // // // //             )}

// // // // //           </div>

// // // // //         </div>
// // // // //       </section>


// // // // //       {/* Courts and Authorities */}
// // // // //       <section className="section-padding courts-section">
// // // // //         <div className="section-container">

// // // // //           <SectionHeading
// // // // //             eyebrow="Our Jurisdiction"
// // // // //             title="Courts, Tribunals & Authorities"
// // // // //             description="The firm undertakes representation and legal work, subject to jurisdiction, professional enrolment and applicable procedural requirements, before the following forums."
// // // // //           />

// // // // //           <div className="courts-grid">
// // // // //             {[
// // // // //               "Supreme Court of India",
// // // // //               "Bombay High Court and its Aurangabad Bench",
// // // // //               "District and Sessions Courts",
// // // // //               "Civil Courts, Senior Division and Junior Division",
// // // // //               "Judicial Magistrate First Class Courts",
// // // // //               "Chief Judicial Magistrate Courts",
// // // // //               "Special Courts and Designated Courts",
// // // // //               "Family Courts",
// // // // //               "Labour Courts and Industrial Tribunals",
// // // // //               "Consumer Disputes Redressal Commissions",
// // // // //               "Motor Accident Claims Tribunals",
// // // // //               "Revenue Authorities and Revenue Courts",
// // // // //               "Tahsildar and Sub-Divisional Offices",
// // // // //               "District Collector Offices",
// // // // //               "Divisional Commissioner Offices",
// // // // //               "Maharashtra Administrative Tribunal",
// // // // //               "Debt Recovery Tribunal and Appellate Tribunal",
// // // // //               "National Company Law Tribunal",
// // // // //               "Co-operative Courts and Registrar Offices",
// // // // //               "Charity Commissioner Offices",
// // // // //               "Government Departments and Mantralaya",
// // // // //               "Other Statutory Tribunals and Competent Authorities"
// // // // //             ].map((court, index) => (
// // // // //               <div className="court-item" key={index}>
// // // // //                 <span className="court-number">
// // // // //                   {String(index + 1).padStart(2, "0")}
// // // // //                 </span>

// // // // //                 <span>{court}</span>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>

// // // // //         </div>
// // // // //       </section>


// // // // //       {/* Our Commitment */}
// // // // //       <section className="section-padding commitment-section">
// // // // //         <div className="section-container">

// // // // //           <span className="section-eyebrow">
// // // // //             Our Commitment
// // // // //           </span>

// // // // //           <h2>
// // // // //             Professionalism, Integrity &
// // // // //             <span> Effective Representation.</span>
// // // // //           </h2>

// // // // //           <p>
// // // // //             At Adv. Shinde and Mane Associates, we believe that every
// // // // //             legal matter deserves careful consideration, professional
// // // // //             preparation and effective representation. We focus on
// // // // //             understanding each client's legal concerns, analysing
// // // // //             the relevant facts and applicable laws, developing
// // // // //             appropriate legal strategies and providing professional
// // // // //             assistance throughout the legal process.
// // // // //           </p>

// // // // //           <p className="commitment-highlight">
// // // // //             Our objective is to protect legal rights, pursue lawful
// // // // //             remedies and provide dependable legal services with
// // // // //             integrity, diligence and professionalism.
// // // // //           </p>

// // // // //         </div>
// // // // //       </section>

// // // // //     </main>
// // // // //   );
// // // // // }



// // // // import SectionHeading from "../components/common/SectionHeading";
// // // // import PracticeAreaCard from "../components/cards/PracticeAreaCard";

// // // // import usePracticeAreas from "../hooks/usePracticeAreas";
// // // // import useCourts from "../hooks/useCourts";

// // // // export default function PracticeAreas() {
// // // //   // Practice Areas API
// // // //   const {
// // // //     practiceAreas,
// // // //     loading,
// // // //     error,
// // // //   } = usePracticeAreas();

// // // //   // Courts and Authorities API
// // // //   const {
// // // //     courts,
// // // //     loading: courtsLoading,
// // // //     error: courtsError,
// // // //   } = useCourts();

// // // //   return (
// // // //     <main className="inner-page">

// // // //       {/* Page Hero */}
// // // //       <section className="page-hero">
// // // //         <div className="section-container">

// // // //           <span className="section-eyebrow">
// // // //             Our Expertise
// // // //           </span>

// // // //           <h1>Practice Areas</h1>

// // // //           <p>
// // // //             Adv. Shinde and Mane Associates provides comprehensive
// // // //             legal services, professional legal consultation,
// // // //             litigation, representation and legal advisory services
// // // //             across a wide range of legal disciplines. The firm
// // // //             represents individuals, families, businesses, companies,
// // // //             institutions and organisations before various Courts,
// // // //             Tribunals, Commissions, Government Authorities and
// // // //             Revenue Authorities.
// // // //           </p>

// // // //           <p>
// // // //             Our practice covers matters arising under Indian Central
// // // //             and State laws, including civil, criminal, constitutional,
// // // //             commercial, corporate, family, property, taxation, labour,
// // // //             revenue and administrative laws.
// // // //           </p>

// // // //         </div>
// // // //       </section>


// // // //       {/* Practice Areas */}
// // // //       <section className="section-padding">
// // // //         <div className="section-container">

// // // //           <SectionHeading
// // // //             eyebrow="Legal Services"
// // // //             title="Our areas of practice."
// // // //             description="Explore the areas in which our firm provides legal assistance and representation."
// // // //           />

// // // //           <div className="practice-grid">

// // // //             {loading ? (
// // // //               <p>Loading practice areas...</p>
// // // //             ) : error ? (
// // // //               <p>{error}</p>
// // // //             ) : practiceAreas.length > 0 ? (
// // // //               practiceAreas.map((area, index) => (
// // // //                 <PracticeAreaCard
// // // //                   key={area.id || area._id}
// // // //                   area={area}
// // // //                   index={index}
// // // //                 />
// // // //               ))
// // // //             ) : (
// // // //               <p>No practice areas available at the moment.</p>
// // // //             )}

// // // //           </div>

// // // //         </div>
// // // //       </section>


// // // //       {/* Courts and Authorities */}
// // // //       <section className="section-padding courts-section">
// // // //         <div className="section-container">

// // // //           <SectionHeading
// // // //             eyebrow={courts.eyebrow}
// // // //             title={courts.title}
// // // //             description={courts.description}
// // // //           />

// // // //           <div className="courts-grid">

// // // //             {courtsLoading ? (
// // // //               <p>Loading courts and authorities...</p>
// // // //             ) : courtsError ? (
// // // //               <p>{courtsError}</p>
// // // //             ) : courts.items.length > 0 ? (
// // // //               courts.items.map((court, index) => (
// // // //                 <div className="court-item" key={index}>

// // // //                   <span className="court-number">
// // // //                     {String(index + 1).padStart(2, "0")}
// // // //                   </span>

// // // //                   <span>{court}</span>

// // // //                 </div>
// // // //               ))
// // // //             ) : (
// // // //               <p>No courts and authorities available.</p>
// // // //             )}

// // // //           </div>

// // // //         </div>
// // // //       </section>


// // // //       {/* Our Commitment */}
// // // //       <section className="section-padding commitment-section">
// // // //         <div className="section-container">

// // // //           <span className="section-eyebrow">
// // // //             Our Commitment
// // // //           </span>

// // // //           <h2>
// // // //             Professionalism, Integrity &
// // // //             <span> Effective Representation.</span>
// // // //           </h2>

// // // //           <p>
// // // //             At Adv. Shinde and Mane Associates, we believe that every
// // // //             legal matter deserves careful consideration, professional
// // // //             preparation and effective representation. We focus on
// // // //             understanding each client's legal concerns, analysing
// // // //             the relevant facts and applicable laws, developing
// // // //             appropriate legal strategies and providing professional
// // // //             assistance throughout the legal process.
// // // //           </p>

// // // //           <p className="commitment-highlight">
// // // //             Our objective is to protect legal rights, pursue lawful
// // // //             remedies and provide dependable legal services with
// // // //             integrity, diligence and professionalism.
// // // //           </p>

// // // //         </div>
// // // //       </section>

// // // //     </main>
// // // //   );
// // // // }


// // // import { Link } from "react-router-dom";

// // // import {

// // //   Scale,

// // //   Building2,

// // //   FileText,

// // //   BriefcaseBusiness,

// // //   ShieldCheck,

// // //   Landmark,

// // //   Handshake,

// // //   House,

// // //   Calculator,

// // //   ArrowUpRight,

// // // } from "lucide-react";

// // // import SectionHeading from "../components/common/SectionHeading";

// // // import usePracticeAreas from "../hooks/usePracticeAreas";

// // // import useCourts from "../hooks/useCourts";

 

// // // const iconMap = {

// // //   Scale,

// // //   Building2,

// // //   FileText,

// // //   BriefcaseBusiness,

// // //   ShieldCheck,

// // //   Landmark,

// // //   Handshake,

// // //   House,

// // //   Calculator,

// // // };

 

// // // export default function PracticeAreas() {

// // //   const { practiceAreas, loading, error } = usePracticeAreas();

// // //   const {

// // //     courts,

// // //     loading: courtsLoading,

// // //     error: courtsError,

// // //   } = useCourts();

 

// // //   const areas = Array.isArray(practiceAreas) ? practiceAreas : [];

// // //   const courtItems = Array.isArray(courts?.items) ? courts.items : [];

 

// // //   return (

// // //     <main className="practice-page inner-page">

// // //       {/* Practice Areas */}

// // //       <section className="practice-main-section">

// // //         <div className="practice-main-container">

// // //           <div className="practice-main-heading">

// // //             <div className="practice-main-eyebrow">

// // //               <span />

// // //               <span>OUR EXPERTISE</span>

// // //               <span />

// // //             </div>

 

// // //             <h1>

// // //               Practice <em>Areas</em>

// // //             </h1>

 

// // //             <p>

// // //               Adv. Shinde and Mane Associates provides comprehensive legal

// // //               services, professional legal consultation, litigation,

// // //               representation, and legal advisory services across civil,

// // //               criminal, constitutional, commercial, corporate, family, property,

// // //               taxation, labour, revenue, and administrative laws.

// // //             </p>

// // //           </div>

 

// // //           {loading ? (

// // //             <p className="practice-loading">Loading practice areas...</p>

// // //           ) : error ? (

// // //             <p className="practice-error">{error}</p>

// // //           ) : areas.length > 0 ? (

// // //             <div className="practice-main-grid">

// // //               {areas.map((area, index) => {

// // //                 const Icon = iconMap[area.icon] || Scale;

// // //                 const formattedNumber = String(

// // //                   area.number ?? index + 1

// // //                 ).padStart(2, "0");

 

// // //                 return (

// // //                   <article

// // //                     className="practice-main-card"

// // //                     key={area.id || area._id || `${formattedNumber}-${index}`}

// // //                     id={`practice-${formattedNumber}`}

// // //                   >

// // //                     <div className="practice-main-card-top">

// // //                       <span className="practice-main-number">

// // //                         {formattedNumber}

// // //                       </span>

 

// // //                       <div className="practice-main-icon">

// // //                         <Icon size={24} strokeWidth={1.5} />

// // //                       </div>

// // //                     </div>

 

// // //                     <h2>{area.title}</h2>

 

// // //                     {area.description && <p>{area.description}</p>}

 

// // //                     <Link

// // //                       to="/contact"

// // //                       className="practice-main-link"

// // //                       aria-label={`Enquire about ${area.title}`}

// // //                     >

// // //                       <span>Enquire About Matter</span>

// // //                       <ArrowUpRight size={16} />

// // //                     </Link>

// // //                   </article>

// // //                 );

// // //               })}

// // //             </div>

// // //           ) : (

// // //             <p className="practice-empty">

// // //               No practice areas available at the moment.

// // //             </p>

// // //           )}

// // //         </div>

// // //       </section>

 

// // //       {/* Courts and Authorities */}

// // //       <section className="section-padding courts-section">

// // //         <div className="section-container">

// // //           <SectionHeading

// // //             eyebrow={courts?.eyebrow}

// // //             title={courts?.title}

// // //             description={courts?.description}

// // //           />

 

// // //           <div className="courts-grid">

// // //             {courtsLoading ? (

// // //               <p>Loading courts and authorities...</p>

// // //             ) : courtsError ? (

// // //               <p>{courtsError}</p>

// // //             ) : courtItems.length > 0 ? (

// // //               courtItems.map((court, index) => (

// // //                 <div className="court-item" key={index}>

// // //                   <span className="court-number">

// // //                     {String(index + 1).padStart(2, "0")}

// // //                   </span>

 

// // //                   <span>{court}</span>

// // //                 </div>

// // //               ))

// // //             ) : (

// // //               <p>No courts and authorities available.</p>

// // //             )}

// // //           </div>

// // //         </div>

// // //       </section>

 

// // //       {/* Our Commitment */}

// // //       <section className="section-padding commitment-section">

// // //         <div className="section-container">

// // //           <span className="section-eyebrow">Our Commitment</span>

 

// // //           <h2>

// // //             Professionalism, Integrity &amp;

// // //             <span> Effective Representation.</span>

// // //           </h2>

 

// // //           <p>

// // //             At Adv. Shinde and Mane Associates, we believe that every legal

// // //             matter deserves careful consideration, professional preparation, and

// // //             effective representation. We focus on understanding each client&apos;s

// // //             legal concerns, analysing the relevant facts and applicable laws,

// // //             developing appropriate legal strategies, and providing professional

// // //             assistance throughout the legal process.

// // //           </p>

 

// // //           <p className="commitment-highlight">

// // //             Our objective is to protect legal rights, pursue lawful remedies,

// // //             and provide dependable legal services with integrity, diligence, and

// // //             professionalism.

// // //           </p>

// // //         </div>

// // //       </section>

// // //     </main>

// // //   );

// // // }


// // import { useState } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   Scale,
// //   Building2,
// //   FileText,
// //   BriefcaseBusiness,
// //   ShieldCheck,
// //   Shield,
// //   Landmark,
// //   Handshake,
// //   House,
// //   Calculator,
// //   ArrowUpRight,
// //   ChevronDown,
// //   ChevronUp,
// // } from "lucide-react";
// // import SectionHeading from "../components/common/SectionHeading";
// // import usePracticeAreas from "../hooks/usePracticeAreas";
// // import useCourts from "../hooks/useCourts";

// // const iconMap = {
// //   Scale,
// //   Building2,
// //   FileText,
// //   BriefcaseBusiness,
// //   ShieldCheck,
// //   Shield,
// //   Landmark,
// //   Handshake,
// //   House,
// //   Calculator,
// // };

// // function PracticeAreaItem({ area, index }) {
// //   const [showServices, setShowServices] = useState(false);

// //   const areaData = area?.data || {};
// //   const title = area?.title || "Practice Area";
// //   const description = area?.description ?? areaData?.description ?? "";
// //   const iconKey = area?.icon ?? areaData?.icon ?? "Scale";
// //   const services = Array.isArray(area?.services)
// //     ? area.services
// //     : Array.isArray(areaData?.services)
// //     ? areaData.services
// //     : [];

// //   const orderNum = area?.displayOrder ?? area?.number ?? index + 1;
// //   const formattedNumber = String(orderNum).padStart(2, "0");
// //   const Icon = iconMap[iconKey] || Scale;

// //   return (
// //     <article
// //       className="practice-main-card"
// //       id={area?.slug || `practice-${formattedNumber}`}
// //     >
// //       <div className="practice-main-card-top">
// //         <span className="practice-main-number">{formattedNumber}</span>

// //         <div className="practice-main-icon">
// //           <Icon size={24} strokeWidth={1.5} />
// //         </div>
// //       </div>

// //       <h2>{title}</h2>

// //       {description && <p>{description}</p>}

// //       {services.length > 0 && (
// //         <button
// //           type="button"
// //           className="practice-main-explore-btn"
// //           onClick={() => setShowServices((prev) => !prev)}
// //           aria-expanded={showServices}
// //         >
// //           <span>{showServices ? "Hide Services" : "Explore Services"}</span>
// //           {showServices ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
// //         </button>
// //       )}

// //       {showServices && services.length > 0 && (
// //         <ul className="practice-main-services">
// //           {services.map((service, idx) => (
// //             <li key={idx}>{service}</li>
// //           ))}
// //         </ul>
// //       )}

// //       <Link
// //         to="/contact"
// //         state={{ practiceArea: title, slug: area?.slug }}
// //         className="practice-main-link"
// //         aria-label={`Enquire about ${title}`}
// //       >
// //         <span>Enquire About Matter</span>
// //         <ArrowUpRight size={16} />
// //       </Link>
// //     </article>
// //   );
// // }

// // export default function PracticeAreas() {
// //   const { practiceAreas, loading, error } = usePracticeAreas();
// //   const {
// //     courts,
// //     loading: courtsLoading,
// //     error: courtsError,
// //   } = useCourts();

// //   const areas = Array.isArray(practiceAreas) ? practiceAreas : [];
// //   const courtItems = Array.isArray(courts?.items) ? courts.items : [];

// //   return (
// //     <main className="practice-page inner-page">
// //       {/* Practice Areas */}
// //       <section className="practice-main-section">
// //         <div className="practice-main-container">
// //           <div className="practice-main-heading">
// //             <div className="practice-main-eyebrow">
// //               <span />
// //               <span>OUR EXPERTISE</span>
// //               <span />
// //             </div>

// //             <h1>
// //               Practice <em>Areas</em>
// //             </h1>

// //             <p>
// //               Adv. Shinde and Mane Associates provides comprehensive legal
// //               services, professional legal consultation, litigation,
// //               representation, and legal advisory services across civil,
// //               criminal, constitutional, commercial, corporate, family, property,
// //               taxation, labour, revenue, and administrative laws.
// //             </p>
// //           </div>

// //           {loading ? (
// //             <p className="practice-loading">Loading practice areas...</p>
// //           ) : error ? (
// //             <p className="practice-error">{error}</p>
// //           ) : areas.length > 0 ? (
// //             <div className="practice-main-grid">
// //               {areas.map((area, index) => (
// //                 <PracticeAreaItem
// //                   key={area.id || area._id || `${index}`}
// //                   area={area}
// //                   index={index}
// //                 />
// //               ))}
// //             </div>
// //           ) : (
// //             <p className="practice-empty">
// //               No practice areas available at the moment.
// //             </p>
// //           )}
// //         </div>
// //       </section>

// //       {/* Courts and Authorities */}
// //       <section className="section-padding courts-section">
// //         <div className="section-container">
// //           <SectionHeading
// //             eyebrow={courts?.eyebrow}
// //             title={courts?.title}
// //             description={courts?.description}
// //           />

// //           <div className="courts-grid">
// //             {courtsLoading ? (
// //               <p>Loading courts and authorities...</p>
// //             ) : courtsError ? (
// //               <p>{courtsError}</p>
// //             ) : courtItems.length > 0 ? (
// //               courtItems.map((court, index) => (
// //                 <div className="court-item" key={index}>
// //                   <span className="court-number">
// //                     {String(index + 1).padStart(2, "0")}
// //                   </span>

// //                   <span>{court}</span>
// //                 </div>
// //               ))
// //             ) : (
// //               <p>No courts and authorities available.</p>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Our Commitment */}
// //       <section className="section-padding commitment-section">
// //         <div className="section-container">
// //           <span className="section-eyebrow">Our Commitment</span>

// //           <h2>
// //             Professionalism, Integrity &amp;
// //             <span> Effective Representation.</span>
// //           </h2>

// //           <p>
// //             At Adv. Shinde and Mane Associates, we believe that every legal
// //             matter deserves careful consideration, professional preparation, and
// //             effective representation. We focus on understanding each client&apos;s
// //             legal concerns, analysing the relevant facts and applicable laws,
// //             developing appropriate legal strategies, and providing professional
// //             assistance throughout the legal process.
// //           </p>

// //           <p className="commitment-highlight">
// //             Our objective is to protect legal rights, pursue lawful remedies,
// //             and provide dependable legal services with integrity, diligence, and
// //             professionalism.
// //           </p>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }


// import { useState } from "react";
// import { Link } from "react-router-dom";

// import {
//   Scale,
//   Building2,
//   FileText,
//   BriefcaseBusiness,
//   ShieldCheck,
//   Shield,
//   Landmark,
//   Handshake,
//   House,
//   Calculator,
//   ArrowUpRight,
//   X,
//   Pause,
//   Play,
// } from "lucide-react";

// import SectionHeading from "../components/common/SectionHeading";
// import usePracticeAreas from "../hooks/usePracticeAreas";
// import useCourts from "../hooks/useCourts";


// // ==========================================
// // ICON MAPPING
// // ==========================================

// const iconMap = {
//   Scale,
//   Building2,
//   FileText,
//   BriefcaseBusiness,
//   ShieldCheck,
//   Shield,
//   Landmark,
//   Handshake,
//   House,
//   Calculator,
// };

// // ==========================================
// // PRACTICE AREA CARD
// // ==========================================

// function PracticeAreaItem({ area, index }) {
//   const [showServices, setShowServices] = useState(false);

//   const data = area.data || area;

//   const title = data.title || "Legal Practice";
//   const description = data.description || "";
//   const services = Array.isArray(data.services) ? data.services : [];

//   const Icon = iconMap[data.icon] || Scale;

//   return (
//     <>
//       <article
//         className="practice-main-card"
//         style={{ "--card-index": index }}
//       >
//         <div className="practice-main-card-top">
//           <span className="practice-main-number">
//             {String(index + 1).padStart(2, "0")}
//           </span>

//           <div className="practice-main-icon">
//             <Icon size={27} strokeWidth={1.5} />
//           </div>
//         </div>

//         <div className="practice-main-content">
//           <h2>{title}</h2>

//           <p>{description}</p>
//         </div>

//         <div className="practice-main-card-bottom">
//           <button
//             type="button"
//             className="practice-main-explore-btn"
//             onClick={() => setShowServices(true)}
//           >
//             Explore Services
//             <ArrowUpRight size={17} />
//           </button>

//           <Link
//             to={`/contact?practice=${encodeURIComponent(title)}`}
//             className="practice-main-link"
//           >
//             Enquire Now
//             <ArrowUpRight size={17} />
//           </Link>
//         </div>
//       </article>

//       {/* SERVICES POPUP */}

//       {showServices && (
//         <div
//           className="practice-modal-overlay"
//           onClick={() => setShowServices(false)}
//         >
//           <div
//             className="practice-modal"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               type="button"
//               className="practice-modal-close"
//               onClick={() => setShowServices(false)}
//               aria-label="Close services popup"
//             >
//               <X size={22} />
//             </button>

//             <span className="practice-modal-eyebrow">
//               OUR LEGAL SERVICES
//             </span>

//             <div className="practice-modal-icon">
//               <Icon size={30} strokeWidth={1.5} />
//             </div>

//             <h2>{title}</h2>

//             <p className="practice-modal-description">
//               {description}
//             </p>

//             <div className="practice-modal-divider" />

//             <h3>Services We Offer</h3>

//             {services.length > 0 ? (
//               <ul className="practice-modal-services">
//                 {services.map((service, serviceIndex) => (
//                   <li key={serviceIndex}>
//                     <span className="practice-service-dot" />
//                     {typeof service === "string"
//                       ? service
//                       : service.title || service.name}
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p className="practice-modal-empty">
//                 Please contact us to learn more about our services.
//               </p>
//             )}

//             <Link
//               to={`/contact?practice=${encodeURIComponent(title)}`}
//               className="practice-modal-cta"
//             >
//               Discuss Your Legal Matter
//               <ArrowUpRight size={18} />
//             </Link>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// // ==========================================
// // COURTS MARQUEE
// // ==========================================

// function CourtsMarquee({ items }) {
//   const [isPaused, setIsPaused] = useState(false);

//   if (!items || items.length === 0) return null;

//   const courtNames = items.map((item) =>
//     typeof item === "string"
//       ? item
//       : item.title || item.name || item.courtName || ""
//   ).filter(Boolean);

//   if (courtNames.length === 0) return null;

//   return (
//     <div className="courts-marquee-wrapper">
//       <button
//         type="button"
//         className="courts-marquee-control"
//         onClick={() => setIsPaused((previous) => !previous)}
//         aria-label={isPaused ? "Resume scrolling" : "Pause scrolling"}
//       >
//         {isPaused ? <Play size={15} /> : <Pause size={15} />}
//         <span>{isPaused ? "Resume" : "Pause"}</span>
//       </button>

//       <div
//         className={`courts-marquee ${isPaused ? "is-paused" : ""}`}
//         onClick={() => setIsPaused((previous) => !previous)}
//         role="button"
//         tabIndex={0}
//         aria-label="Click to pause or resume courts scrolling"
//         onKeyDown={(e) => {
//           if (e.key === "Enter" || e.key === " ") {
//             e.preventDefault();
//             setIsPaused((previous) => !previous);
//           }
//         }}
//       >
//         <div className="courts-marquee-track">
//           {[...courtNames, ...courtNames].map((court, index) => (
//             <div className="court-marquee-item" key={`${court}-${index}`}>
//               <span className="court-marquee-star">✦</span>
//               <span>{court}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       <p className="courts-marquee-hint">
//         Click the scrolling strip to pause or resume
//       </p>
//     </div>
//   );
// }

// // ==========================================
// // MAIN PAGE
// // ==========================================

// export default function PracticeAreas() {
//   const {
//     practiceAreas = [],
//     loading,
//     error,
//   } = usePracticeAreas();

//   const {
//     courts,
//     loading: courtsLoading,
//     error: courtsError,
//   } = useCourts();

//   const courtItems = courts?.items || [];

//   return (
//     <main className="practice-page">

//       {/* ==================================
//           PRACTICE AREAS
//       ================================== */}

//       <section className="practice-main-section">
//         <div className="practice-main-container">

//           <div className="practice-main-heading">
//             <span className="practice-main-eyebrow">
//               LEGAL SERVICES
//             </span>

//             <SectionHeading
//               title="Areas of Expertise"
//               description="A considered approach to varied legal matters and professional representation."
//             />
//           </div>

//           {loading && (
//             <div className="practice-main-message">
//               Loading practice areas...
//             </div>
//           )}

//           {error && (
//             <div className="practice-main-message practice-main-error">
//               Unable to load practice areas. Please try again later.
//             </div>
//           )}

//           {!loading && !error && practiceAreas.length === 0 && (
//             <div className="practice-main-message">
//               No practice areas are currently available.
//             </div>
//           )}

//           {!loading && !error && practiceAreas.length > 0 && (
//             <div className="practice-main-grid">
//               {practiceAreas.map((area, index) => (
//                 <PracticeAreaItem
//                   key={area.id || area._id || index}
//                   area={area}
//                   index={index}
//                 />
//               ))}
//             </div>
//           )}

//         </div>
//       </section>

//       {/* ==================================
//           COURTS AND AUTHORITIES
//       ================================== */}

//       <section className="courts-section">
//         <div className="section-container">

//           <div className="courts-heading">
//             <span className="courts-eyebrow">
//               OUR JURISDICTION
//             </span>

//             <SectionHeading
//               title={courts?.title || "Courts & Authorities"}
//               description={
//                 courts?.description ||
//                 "Our professional representation extends across various courts and legal authorities."
//               }
//             />
//           </div>

//           {courtsLoading && (
//             <p className="courts-message">
//               Loading courts and authorities...
//             </p>
//           )}

//           {courtsError && (
//             <p className="courts-message">
//               Unable to load courts and authorities.
//             </p>
//           )}

//           {!courtsLoading && !courtsError && courtItems.length > 0 && (
//             <CourtsMarquee items={courtItems} />
//           )}

//           {!courtsLoading && !courtsError && courtItems.length === 0 && (
//             <p className="courts-message">
//               No courts or authorities available.
//             </p>
//           )}

//         </div>
//       </section>

//       {/* ==================================
//           COMMITMENT SECTION
//       ================================== */}

//       <section className="commitment-section">
//         <div className="section-container">
//           <div className="commitment-content">

//             <span className="section-eyebrow">
//               OUR COMMITMENT
//             </span>

//             <h2>
//               Dedicated to
//               <span> Professional Excellence.</span>
//             </h2>

//             <p>
//               We believe that effective legal representation begins
//               with understanding, careful preparation and a commitment
//               to protecting our clients' interests.
//             </p>

//             <div className="commitment-highlight">
//               <span className="commitment-highlight-line" />
//               <span>
//                 Integrity. Experience. Representation.
//               </span>
//             </div>

//           </div>
//         </div>
//       </section>

//     </main>
//   );
// }


import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Scale,
  Building2,
  FileText,
  BriefcaseBusiness,
  ShieldCheck,
  Shield,
  Landmark,
  Handshake,
  House,
  Calculator,
  ArrowUpRight,
  X,
  Pause,
  Play,
} from "lucide-react";

import usePracticeAreas from "../hooks/usePracticeAreas";
import useCourts from "../hooks/useCourts";

const iconMap = {
  Scale,
  Building2,
  FileText,
  BriefcaseBusiness,
  ShieldCheck,
  Shield,
  Landmark,
  Handshake,
  House,
  Calculator,
};

function PracticeAreaItem({ area, index }) {
  const [showServices, setShowServices] = useState(false);

  const data = area.data || area;
  const title = data.title || "Legal Practice";
  const description = data.description || "";
  const services = Array.isArray(data.services) ? data.services : [];
  const Icon = iconMap[data.icon] || Scale;

  return (
    <>
      <article
        className="practice-main-card"
        style={{ "--card-index": index }}
      >
        <div className="practice-main-card-top">
          <span className="practice-main-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="practice-main-icon">
            <Icon size={27} strokeWidth={1.5} />
          </div>
        </div>

        <div className="practice-main-content">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <div className="practice-main-card-bottom">
          <button
            type="button"
            className="practice-main-explore-btn"
            onClick={() => setShowServices(true)}
          >
            Explore Services
            <ArrowUpRight size={17} />
          </button>
        </div>
      </article>

      {showServices && (
        <div
          className="practice-modal-overlay"
          onClick={() => setShowServices(false)}
        >
          <div
            className="practice-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="practice-modal-close"
              onClick={() => setShowServices(false)}
              aria-label="Close services popup"
            >
              <X size={22} />
            </button>

            <span className="practice-modal-eyebrow">
              OUR LEGAL SERVICES
            </span>

            <div className="practice-modal-icon">
              <Icon size={30} strokeWidth={1.5} />
            </div>

            <h2>{title}</h2>

            <p className="practice-modal-description">
              {description}
            </p>

            <div className="practice-modal-divider" />

            <h3>Services We Offer</h3>

            {services.length > 0 ? (
              <ul className="practice-modal-services">
                {services.map((service, serviceIndex) => (
                  <li key={serviceIndex}>
                    <span className="practice-service-dot" />
                    {typeof service === "string"
                      ? service
                      : service.title || service.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="practice-modal-empty">
                Please contact us to learn more about our services.
              </p>
            )}

            <Link
              to={`/contact?practice=${encodeURIComponent(title)}`}
              className="practice-modal-cta"
            >
              Discuss Your Legal Matter
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

function CourtsMarquee({ items }) {
  const [isPaused, setIsPaused] = useState(false);

  if (!items || items.length === 0) return null;

  const courtNames = items
    .map((item) =>
      typeof item === "string"
        ? item
        : item.title || item.name || item.courtName || ""
    )
    .filter(Boolean);

  if (courtNames.length === 0) return null;

  return (
    <div className="courts-marquee-wrapper">
      <button
        type="button"
        className="courts-marquee-control"
        onClick={() => setIsPaused((previous) => !previous)}
        aria-label={isPaused ? "Resume scrolling" : "Pause scrolling"}
      >
        {isPaused ? <Play size={15} /> : <Pause size={15} />}
        <span>{isPaused ? "Resume" : "Pause"}</span>
      </button>

      <div
        className={`courts-marquee ${isPaused ? "is-paused" : ""}`}
        onClick={() => setIsPaused((previous) => !previous)}
        role="button"
        tabIndex={0}
        aria-label="Click to pause or resume courts scrolling"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsPaused((previous) => !previous);
          }
        }}
      >
        <div className="courts-marquee-track">
          {[...courtNames, ...courtNames].map((court, index) => (
            <div
              className="court-marquee-item"
              key={`${court}-${index}`}
            >
              <span className="court-marquee-star">✦</span>
              <span>{court}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PracticeAreas() {
  const {
    practiceAreas = [],
    loading,
    error,
  } = usePracticeAreas();

  const {
    courts,
    loading: courtsLoading,
    error: courtsError,
  } = useCourts();

  const courtItems = courts?.items || [];

  return (
    <main className="practice-page">

      {/* MAIN HEADING IMAGE HERO */}
     
<section className="practice-hero">
  <div className="practice-hero-inner">
    <div className="practice-hero-content">
      <span className="practice-hero-eyebrow">
        LEGAL SERVICES
      </span>

      <h1>
        Areas of
        <span> Expertise.</span>
      </h1>

      <div className="practice-hero-line" />

      <p>
        A considered approach to varied legal matters and
        professional representation.
      </p>

      <span className="practice-hero-index">
        KNOWLEDGE · EXPERIENCE · INTEGRITY
      </span>
    </div>

    <div className="practice-hero-image">
      <img
        src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=85"
        alt="Classical legal architecture"
      />

      <div className="practice-hero-image-frame" />

      <div className="practice-hero-image-label">
        <span>01 / LEGAL PRACTICE</span>
      </div>
    </div>
  </div>
</section>


      {/* PRACTICE AREA CARDS - EXISTING DESIGN PRESERVED */}
      <section className="practice-main-section">
        <div className="practice-main-container">

          {loading && (
            <div className="practice-main-message">
              Loading practice areas...
            </div>
          )}

          {error && (
            <div className="practice-main-message practice-main-error">
              Unable to load practice areas. Please try again later.
            </div>
          )}

          {!loading && !error && practiceAreas.length === 0 && (
            <div className="practice-main-message">
              No practice areas are currently available.
            </div>
          )}

          {!loading && !error && practiceAreas.length > 0 && (
            <div className="practice-main-grid">
              {practiceAreas.map((area, index) => (
                <PracticeAreaItem
                  key={area.id || area._id || index}
                  area={area}
                  index={index}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* COURTS SECTION WITH BACKGROUND IMAGE */}
      <section className="courts-section">
        <div className="courts-background-overlay">
          <div className="courts-inner">

            <div className="courts-heading">
              <span className="courts-eyebrow">
                OUR JURISDICTION
              </span>

              <h2>
                {courts?.title || "Courts & Authorities"}
              </h2>

              <div className="courts-heading-line" />

              <p>
                {courts?.description ||
                  "Our professional representation extends across various courts and legal authorities."}
              </p>
            </div>

            {courtsLoading && (
              <p className="courts-message">
                Loading courts and authorities...
              </p>
            )}

            {courtsError && (
              <p className="courts-message">
                Unable to load courts and authorities.
              </p>
            )}

            {!courtsLoading &&
              !courtsError &&
              courtItems.length > 0 && (
                <CourtsMarquee items={courtItems} />
              )}

            {!courtsLoading &&
              !courtsError &&
              courtItems.length === 0 && (
                <p className="courts-message">
                  No courts or authorities available.
                </p>
              )}

          </div>
        </div>
      </section>

      {/* COMMITMENT SECTION WITH IMAGE */}
     
<section className="commitment-section">
  <div className="commitment-inner">

    <div className="commitment-top">
      <span className="commitment-eyebrow">
        THE PRINCIPLES THAT GUIDE US
      </span>

      <span className="commitment-number">
        02 — OUR PHILOSOPHY
      </span>
    </div>

    <div className="commitment-main">

      <div className="commitment-visual">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=85"
          alt="Professional legal consultation"
          loading="lazy"
        />

        <div className="commitment-visual-caption">
          <span>OUR APPROACH</span>
          <p>Every matter deserves attention, preparation and integrity.</p>
        </div>

        <div className="commitment-visual-outline" />
      </div>

      <div className="commitment-content">

        <h2>
          Professionalism,
          <br />
          Integrity <span>&</span>
          <br />
          Effective Representation.
        </h2>

        <div className="commitment-line" />

        <p>
          At Adv. Shinde and Mane Associates, we believe that every legal
          matter deserves careful consideration, professional preparation,
          and effective representation. We focus on understanding each
          client's legal concerns, analysing the relevant facts and
          applicable laws, developing appropriate legal strategies, and
          providing professional assistance throughout the legal process.
        </p>

        <p className="commitment-highlight">
          Our objective is to protect legal rights, pursue lawful remedies,
          and provide dependable legal services with integrity, diligence,
          and professionalism.
        </p>

        <div className="commitment-footer">
          <span className="commitment-footer-line" />
          <span>COMMITTED TO YOUR LEGAL INTERESTS</span>
        </div>

      </div>
    </div>
  </div>
</section>


    </main>
  );
}
