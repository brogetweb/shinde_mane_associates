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