
// import { Link } from "react-router-dom";
// import {
//   Scale,
//   Building2,
//   FileText,
//   BriefcaseBusiness,
//   ShieldCheck,
//   Landmark,
//   Handshake,
//   House,
//   ArrowUpRight,
//   Calculator,
// } from "lucide-react";
// import useExpertiseAreas from "../hooks/useExpertiseAreas";

// const iconMap = {
//   Scale,
//   Building2,
//   FileText,
//   BriefcaseBusiness,
//   ShieldCheck,
//   Landmark,
//   Handshake,
//   House,
//   Calculator,
// };

// function Expertise() {
//    const {
//     expertiseAreas,
//     loading,
//     error,
//   } = useExpertiseAreas();

//   return (
//     <div className="expertise-page">

//       {/* HERO */}
//       <section className="expertise-hero">
//         <div className="expertise-hero-overlay">
//           <div className="section-container expertise-hero-content">
//             <span className="expertise-eyebrow">
//               MANE & SHINDE ASSOCIATES
//             </span>

//             <h1>
//               Our <span>Expertise</span>
//             </h1>

//             <p>
//               Thoughtful legal counsel, strategic insight and
//               a commitment to navigating complex legal matters
//               with clarity and diligence.
//             </p>

//             <div className="expertise-hero-line"></div>

//             <span className="expertise-hero-caption">
//               LEGAL KNOWLEDGE &bull; STRATEGIC APPROACH &bull; PROFESSIONAL COMMITMENT
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="expertise-intro section-padding">
//         <div className="section-container expertise-intro-grid">

//           <div className="expertise-intro-heading">
//             <span className="expertise-label">
//               OUR AREAS OF PRACTICE
//             </span>

//             <h2>
//               Legal matters demand
//               <span> clarity, diligence</span>
//               and thoughtful strategy.
//             </h2>
//           </div>

//           <div className="expertise-intro-text">
//             <p>
//               At Mane & Shinde Associates, our practice encompasses
//               a range of legal matters involving individuals,
//               businesses and organizations.
//             </p>

//             <p>
//               We approach each matter with attention to its
//               circumstances, a considered understanding of the
//               legal issues and a commitment to professional
//               responsibility.
//             </p>

//             <p>
//               Explore our areas of practice to learn more about
//               the legal matters we handle.
//             </p>
//           </div>

//         </div>
//       </section>

//       {/* EXPERTISE LIST */}
//      {/* EXPERTISE LIST */}
// <section className="expertise-list-section">
//   <div className="section-container">

//     <div className="expertise-list-header">
//       <div>
//         <span className="expertise-label">
//           LEGAL SERVICES
//         </span>

//         <h2>Areas of Expertise</h2>
//       </div>

//       <p>
//         A considered approach to varied legal matters
//         and professional representation.
//       </p>
//     </div>

//     {loading && (
//       <p className="expertise-loading">
//         Loading expertise areas...
//       </p>
//     )}

//     {error && (
//       <p className="expertise-error">
//         {error}
//       </p>
//     )}

//     {!loading && !error && expertiseAreas.length === 0 && (
//       <p className="expertise-empty">
//         No expertise areas available at the moment.
//       </p>
//     )}

//     {!loading && !error && expertiseAreas.length > 0 && (
//       <div className="expertise-items">
//         {expertiseAreas.map((area, index) => {
//           const Icon = iconMap[area.icon] || Scale;

//           return (
//             <article
//               className={`expertise-item ${
//                 index % 2 !== 0 ? "expertise-item-alt" : ""
//               }`}
//               key={area.id}
//               id={`expertise-${area.number}`}
//             >
//               <div className="expertise-item-number">
//                 {area.number}
//               </div>

//               <div className="expertise-item-icon">
//                 <Icon size={28} strokeWidth={1.4} />
//               </div>

//               <div className="expertise-item-main">
//                 <h3>{area.title}</h3>

//                 <p className="expertise-item-description">
//                   {area.description}
//                 </p>

//                 <div className="expertise-services">
//                   {area.services.map((service, serviceIndex) => (
//                     <span key={serviceIndex}>
//                       {service}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               <Link
//                 to="/contact"
//                 className="expertise-item-link"
//                 aria-label={`Enquire about ${area.title}`}
//               >
//                 <ArrowUpRight size={20} />
//               </Link>
//             </article>
//           );
//         })}
//       </div>
//     )}

//   </div>
// </section>

//       {/* APPROACH */}
//       <section className="expertise-approach section-padding">
//         <div className="section-container expertise-approach-grid">

//           <div className="expertise-approach-image">
//             <img
//               src="/images/about-office.jpg"
//               alt="Professional legal office setting"
//             />
//           </div>

//           <div className="expertise-approach-content">
//             <span className="expertise-label">
//               OUR APPROACH
//             </span>

//             <h2>
//               Every matter deserves
//               <span> careful consideration.</span>
//             </h2>

//             <p>
//               We believe legal work requires more than an understanding
//               of the law. It requires careful attention to facts,
//               an appreciation of the client's circumstances and
//               a responsible approach to the issues involved.
//             </p>

//             <p>
//               Our focus is on clear communication, thoughtful
//               assessment and professional handling of legal matters.
//             </p>

//             <Link to="/about" className="button-primary">
//               About Our Firm
//             </Link>
//           </div>

//         </div>
//       </section>

//       {/* CTA */}
//       <section className="expertise-cta">
//         <div className="section-container">
//           <span className="expertise-label">
//             MANE & SHINDE ASSOCIATES
//           </span>

//           <h2>
//             Seeking legal guidance
//             <span> for your matter?</span>
//           </h2>

//           <p>
//             For information about our firm and areas of practice,
//             you may explore our website or contact us.
//           </p>

//           <Link to="/contact" className="expertise-cta-button">
//             Contact Our Firm
//           </Link>
//         </div>
//       </section>

//     </div>
//   );
// }

// export default Expertise;



import { Link } from "react-router-dom";
import {
  Scale,
  Building2,
  FileText,
  BriefcaseBusiness,
  ShieldCheck,
  Landmark,
  Handshake,
  House,
  ArrowUpRight,
  Calculator,
  Gavel,
  Check,
} from "lucide-react";
import useExpertiseAreas from "../hooks/useExpertiseAreas";
import { resolveMediaUrl } from "../utils/mediaUrl";
import ourExpertiseApproachImg from "../assets/ourExpertiseapproch.avif";
import ExpertiseBannerImg from "../assets/expertiseBanner.jpeg";
import Expertise1 from "../assets/expertise1.avif";
import Expertise2 from "../assets/expertise2.avif";
import Expertise3 from "../assets/expertise3.avif";
import Expertise4 from "../assets/expertise4.jpg";
import Expertise5 from "../assets/expertise5.jpeg";
import Expertise6 from "../assets/expertise6.avif";
import Expertise7 from "../assets/expertise7.avif";
import Expertise8 from "../assets/expertise8.jpg";

const iconMap = {
  Scale,
  Building2,
  FileText,
  BriefcaseBusiness,
  ShieldCheck,
  Landmark,
  Handshake,
  House,
  Calculator,
};

const HIGHLIGHTS = [
  {
    icon: Scale,
    title: "Strategic Legal Representation",
    description:
      "Case-specific legal research, pleadings, and advocacy tailored to facts, evidence, and applicable law.",
  },
  {
    icon: ShieldCheck,
    title: "Ethical & Confidential Counsel",
    description:
      "Clear communication, transparency, and strict confidentiality across litigation and advisory matters.",
  },
  {
    icon: Landmark,
    title: "Multi-Forum Practice",
    description:
      "Representation across courts, tribunals, revenue authorities, and regulatory forums.",
  },
];

const KEYWORDS = [
  "CIVIL & CRIMINAL",
  "CORPORATE & COMMERCIAL",
  "PROPERTY & REVENUE",
  "FAMILY & MATRIMONIAL",
  "DRAFTING & ADVISORY",
  "LITIGATION & REMEDIES",
];

const APPROACH_POINTS = [
  "Individual attention and a carefully developed legal strategy for every matter.",
  "Thorough review of facts, evidence, documentation, and applicable statutes.",
  "Transparent communication and consistent case management across forums.",
  "Ethical advocacy focused on safeguarding clients' rights and interests.",
];

const areaImages = [
 Expertise1,
 Expertise2,
 Expertise3,
 Expertise4,
 Expertise5,
 Expertise6,
 Expertise7,
 Expertise8
];

function Expertise() {
  const { expertiseAreas, loading, error } = useExpertiseAreas();

  const areas = Array.isArray(expertiseAreas) ? expertiseAreas : [];

  return (
    <div className="expertise-page">
      {/* OVERVIEW & VISUAL COLLAGE */}
      <section className="our-expertise-section">
        <div className="our-expertise-background-mark" aria-hidden="true">
          <Scale />
        </div>

        <div className="our-expertise-container">
          <div className="our-expertise-visual">
            <div className="our-expertise-main-image">
              <img
                src={ExpertiseBannerImg}
                alt="Mane & Shinde Associates legal practice"
                loading="lazy"
              />
              <div className="our-expertise-image-overlay">
                <span>Thoughtful Counsel &amp; Strategic Advocacy</span>
              </div>
            </div>

            <div className="our-expertise-bottom-grid">
              <div className="our-expertise-secondary-image">
                <img
                  src={Expertise1}
                  alt="Legal reference and documentation"
                  loading="lazy"
                />
                <div className="our-expertise-secondary-overlay">
                  <Gavel size={28} strokeWidth={1.5} />
                </div>
              </div>

              <div className="our-expertise-stat-card">
                <div className="our-expertise-stat-icon">
                  <Scale size={20} strokeWidth={1.6} />
                </div>
                <div className="our-expertise-stat-number">
                  {areas.length || "08"}
                </div>
                <div className="our-expertise-stat-label">Practice Pillars</div>
                <div className="our-expertise-stat-line" />
              </div>
            </div>
          </div>

          <div className="our-expertise-content">
            <div className="our-expertise-eyebrow">
              <span>MANE &amp; SHINDE ASSOCIATES</span>
              <span className="our-expertise-eyebrow-line" />
            </div>

            <h1 className="our-expertise-title">
              Our Expertise<span className="our-expertise-title-dot">.</span>
            </h1>

            <p className="our-expertise-description">
              Thoughtful legal counsel, strategic insight, and a commitment to
              navigating complex legal matters for individuals, businesses, and
              organizations with clarity and diligence.
            </p>

            <div className="our-expertise-highlights">
              {HIGHLIGHTS.map((item) => {
                const HighlightIcon = item.icon;

                return (
                  <div className="our-expertise-highlight" key={item.title}>
                    <div className="our-expertise-highlight-icon">
                      <HighlightIcon size={26} strokeWidth={1.5} />
                    </div>
                    <div className="our-expertise-highlight-text">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="our-expertise-keywords">
              {KEYWORDS.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>

            <Link to="/contact" className="our-expertise-button">
              <span>Consult Our Firm</span>
              <span className="our-expertise-button-icon">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* AREAS OF EXPERTISE GRID */}
      <section className="expertise-areas-section" id="areas-of-expertise">
        <div className="expertise-areas-container">
          <div className="expertise-areas-heading">
            <div className="expertise-areas-eyebrow">
              {/* <span /> */}
              <span>OUR AREAS OF PRACTICE</span>
              {/* <span /> */}
            </div>

            <h2>Areas of Expertise</h2>

            <p>
              Legal matters demand clarity, diligence, and thoughtful strategy.
              Explore the practice areas and legal services we handle.
            </p>
          </div>

          {loading && (
            <p className="expertise-loading">Loading expertise areas...</p>
          )}

          {error && <p className="expertise-error">{error}</p>}

          {!loading && !error && areas.length === 0 && (
            <p className="expertise-empty">
              No expertise areas available at the moment.
            </p>
          )}

          {!loading && !error && areas.length > 0 && (
            <div className="expertise-areas-grid">
              {areas.map((area, index) => {
                const Icon = iconMap[area.icon] || Scale;
                const formattedNumber = String(
                  area.number ?? index + 1
                ).padStart(2, "0");
                const services = Array.isArray(area.services)
                  ? area.services
                  : [];
                const cardImage =
                  resolveMediaUrl(area.image || area.data?.image) ||
                  areaImages[index % areaImages.length];

                return (
                  <article
                    className="expertise-area-card"
                    key={area.id || area._id || `${formattedNumber}-${index}`}
                    id={`expertise-${formattedNumber}`}
                    style={{
                      "--area-delay": `${index * 90}ms`,
                      "--area-image": `url("${cardImage}")`,
                    }}
                  >
                    <div className="expertise-area-image" />

                    <div className="expertise-area-number">
                      {formattedNumber}
                    </div>

                    <div className="expertise-area-title-panel">
                      <Icon size={22} strokeWidth={1.6} />
                      <h3>{area.title}</h3>
                      <ArrowUpRight
                        size={18}
                        className="expertise-area-arrow"
                      />
                    </div>

                    <div className="expertise-area-details">
                      <div className="expertise-area-details-heading">
                        <Icon size={22} strokeWidth={1.6} />
                        <h3>{area.title}</h3>
                      </div>

                      {area.description && <p>{area.description}</p>}

                      {services.length > 0 && (
                        <div className="expertise-area-tags">
                          {services.map((service, serviceIndex) => (
                            <span key={serviceIndex}>{service}</span>
                          ))}
                        </div>
                      )}

                      <Link
                        to="/contact"
                        className="expertise-area-read-more"
                        aria-label={`Enquire about ${area.title}`}
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT CTA BANNER */}
      <section className="expertise-contact-banner">
        <div className="expertise-contact-overlay" />
        <div className="expertise-contact-container">
          <div className="expertise-contact-content">
            <span className="expertise-contact-eyebrow">
              MANE &amp; SHINDE ASSOCIATES
            </span>

            <h2>
              Seeking legal guidance <span>for your matter?</span>
            </h2>

            <p>
              Every matter deserves careful consideration. Reach out to discuss
              your legal requirements or learn more about our firm.
            </p>

            <Link to="/contact" className="expertise-contact-button">
              <span>Contact Our Firm</span>
              <span className="expertise-contact-button-icon">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>

          <div className="expertise-contact-decoration" aria-hidden="true">
            <Scale size={132} strokeWidth={1} />
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="our-approach-section">
        <div className="our-approach-container">
          <div className="our-approach-visual">
            <div className="our-approach-image-decoration" aria-hidden="true" />

            <div className="our-approach-main-image">
              <img src={ourExpertiseApproachImg}
                alt="Legal consultation and case strategy"
                loading="lazy"
              />
              <div className="our-approach-image-shade" />
              <div className="our-approach-image-caption">
                PRINCIPLED ADVOCACY
              </div>
            </div>

            <div className="our-approach-secondary-image">
              <img
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=900&q=85"
                alt="Law library and legal research"
                loading="lazy"
              />
              <div className="our-approach-secondary-overlay">
                <Landmark size={24} strokeWidth={1.5} />
              </div>
            </div>

            <div className="our-approach-seal" aria-hidden="true">
              <div className="our-approach-seal-inner">
                <Scale size={22} strokeWidth={1.6} />
                <span>JUSTICE</span>
              </div>
            </div>
          </div>

          <div className="our-approach-content">
            <div className="our-approach-eyebrow">
              <span />
              <span>OUR APPROACH</span>
            </div>

            <h2 className="our-approach-title2">
              Every matter deserves careful consideration.
            </h2>

            <p className="our-approach-description2">
              We believe legal work requires more than an understanding of the
              law. It requires careful attention to facts, an appreciation of the
              client&apos;s circumstances, and a responsible approach to the
              issues involved.
            </p>

            <div className="our-approach-points">
              {APPROACH_POINTS.map((point, index) => (
                <div
                  className="our-approach-point"
                  key={point}
                  style={{ "--point-index": index }}
                >
                  <span className="our-approach-check">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <p className="our-approach-closing">
              Our focus is on clear communication, thoughtful assessment, and
              professional handling of legal matters.
            </p>

            <Link to="/about" className="our-approach-button">
              <span>About Our Firm</span>
              <span className="our-approach-button-icon">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Expertise;
