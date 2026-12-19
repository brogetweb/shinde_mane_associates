
// import { Link } from "react-router-dom";
// import SectionHeading from "../common/SectionHeading";
// import { ArrowUpRight } from "lucide-react";
// import useAboutContent from "../../hooks/useAboutContent";

// export default function AboutSection() {
//   const { aboutContent, loading, error } = useAboutContent();

//   if (loading) {
//     return (
//       <section
//         className="about-section section-padding"
//         id="about-preview"
//       >
//         <div className="section-container">
//           <p>Loading about section...</p>
//         </div>
//       </section>
//     );
//   }

//   if (error || !aboutContent) {
//     return (
//       <section
//         className="about-section section-padding"
//         id="about-preview"
//       >
//         <div className="section-container">
//           <p>{error || "About content is unavailable."}</p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section
//       className="about-section section-padding"
//       id="about-preview"
//     >
//       <div className="section-container about-grid">

//         <div className="about-visual">
//           <div className="about-image" />

//           <div className="about-image-caption">
//             <span>MS</span>
//             <p>Principle · Precision · Purpose</p>
//           </div>
//         </div>

//         <div className="about-content">
//           <SectionHeading
//             eyebrow="Who We Are"
//             title={aboutContent.previewTitle}
//           />

//           {aboutContent.previewDescription?.map(
//             (paragraph, index) => (
//               <p className="about-description" key={index}>
//                 {paragraph}
//               </p>
//             )
//           )}

//           <Link to="/about" className="text-link">
//             More About Our Firm
//             <ArrowUpRight size={16} />
//           </Link>
//         </div>

//       </div>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Landmark,
  Scale,
  Target,
  Gem,
  Quote,
  ArrowUpRight,
} from "lucide-react";
import useAboutContent from "../../hooks/useAboutContent";
import AboutUsImg from "../../assets/aboutUS.jpeg";
import { resolveMediaUrl } from "../../utils/mediaUrl";

export default function AboutSection() {
  const { aboutContent, loading, error } = useAboutContent();
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || loading) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [loading, aboutContent]);

  if (loading) {
    return (
      <section className="about-section about-visible" id="about-preview">
        <div className="about-container">
          <p className="about-description">Loading about section...</p>
        </div>
      </section>
    );
  }

  if (error || !aboutContent) {
    return (
      <section className="about-section about-visible" id="about-preview">
        <div className="about-container">
          <p className="about-description">
            {error || "About content is unavailable."}
          </p>
        </div>
      </section>
    );
  }

  const content = aboutContent?.data || aboutContent;

  const welcome =
    content?.welcome ||
    content?.eyebrow ||
    "WELCOME TO MANE, SHINDE & ASSOCIATES";

  const heading =
    content?.heading ||
    aboutContent?.previewTitle ||
    content?.previewTitle ||
    "A legal practice built on";

  const highlight = content?.highlight || aboutContent?.highlight || "";

  const previewParagraphs = Array.isArray(aboutContent?.previewDescription)
    ? aboutContent.previewDescription
    : Array.isArray(content?.previewDescription)
    ? content.previewDescription
    : [];

  const description =
    previewParagraphs[0] ||
    content?.description ||
    content?.heroDescription ||
    "";

  const extraParagraphs = previewParagraphs.slice(1);

  const quote =
    content?.quote || content?.tagline || content?.closingLine || "";

  const buttonText = content?.button || "More About Our Firm";

  const buttonLink =
    aboutContent?.previewLink || content?.previewLink || "/about";

  const principles = [
    content?.vision || content?.visionText
      ? {
          icon: Target,
          title: content?.visionTitle || content?.visionLabel || "Our Vision",
          description: content?.visionText || content?.vision,
        }
      : null,
    content?.mission || content?.missionText
      ? {
          icon: Scale,
          title:
            content?.missionTitle || content?.missionLabel || "Our Mission",
          description: content?.missionText || content?.mission,
        }
      : null,
    content?.values || content?.valuesText
      ? {
          icon: Gem,
          title: content?.valuesTitle || content?.valuesLabel || "Our Values",
          description: content?.valuesText || content?.values,
        }
      : null,
  ].filter(Boolean);

  const portraitSrc =
    resolveMediaUrl(content?.portraitImage || aboutContent?.portraitImage) ||
    AboutUsImg;

  const firmLabelTop =
    content?.firmShortName || aboutContent?.firmShortName || "MANE, SHINDE";
  const firmLabelBottom =
    content?.firmSubName || aboutContent?.firmSubName || "& ASSOCIATES";

  return (
    <section
      className={`about-section ${visible ? "about-visible" : ""}`}
      id="about-preview"
      ref={sectionRef}
    >
      <div className="about-decoration about-decoration-one" />
      <div className="about-decoration about-decoration-two" />

      <div className="about-container">
        {/* LEFT CONTENT */}
        <div className="about-left">
          <div className="about-welcome">
            <Landmark size={17} strokeWidth={1.6} />
            <span>{welcome}</span>
          </div>

          <h2 className="about-title">
            {heading}
            {highlight && <span>{highlight}</span>}
          </h2>

          <div className="about-title-line">
            <span />
          </div>

          {description && <p className="about-description">{description}</p>}

          {extraParagraphs.map((paragraph, index) => (
            <p className="about-description" key={index}>
              {paragraph}
            </p>
          ))}

          {quote && (
            <div className="about-quote">
              <Quote className="about-quote-mark" size={30} />
              <p>{quote}</p>
            </div>
          )}

          <Link to={buttonLink} className="about-button">
            <span>{buttonText}</span>

            <span className="about-button-arrow">
              <ArrowUpRight size={19} />
            </span>
          </Link>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">
          {principles.length > 0 && (
            <div className="about-principles">
              {principles.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    className="about-principle"
                    key={item.title}
                    style={{ "--delay": `${index * 180}ms` }}
                  >
                    <div className="about-principle-icon">
                      <Icon size={25} strokeWidth={1.5} />
                    </div>

                    <div className="about-principle-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* PROFESSIONAL PORTRAIT */}
          <div className="about-portrait">
            <div className="about-portrait-image">
              <img
                src={portraitSrc}
                alt="Professional legal advisor"
                loading="lazy"
              />
            </div>

            <div className="about-portrait-overlay">
              <span>{firmLabelTop}</span>
              <small>{firmLabelBottom}</small>
            </div>

            <div className="about-portrait-decoration">
              <Scale size={25} strokeWidth={1.3} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
