
// import { Link } from "react-router-dom";

// function HeroSection() {
//   return (
//     <section className="hero">
//       <div className="section-container">
//         <div className="hero-content">

//           <span className="hero-label">
//             MANE & SHINDE ASSOCIATES
//           </span>

//           <h1>
//             Legal Excellence.
//             <br />
//             <span>Built on Trust.</span>
//           </h1>

//           <p>
//             Dedicated legal counsel and thoughtful representation
//             for individuals, businesses and organizations.
//             We believe in clarity, integrity and commitment.
//           </p>

//           <div className="hero-actions">
//             <Link to="/contact" className="button-primary">
//               Schedule a Consultation
//             </Link>

//             <Link to="/practice-areas" className="button-outline">
//               Explore Our Practice
//             </Link>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// export default HeroSection;

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Scale,
  ShieldCheck,
  Landmark,
  Gavel,
} from "lucide-react";
import { Link } from "react-router-dom";

const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=90",
    icon: Scale,
    eyebrow: "MANE & SHINDE ASSOCIATES",
    title: ["Legal Excellence.", "Built on Trust."],
    description:
      "Dedicated legal counsel and thoughtful representation for individuals, businesses and organizations. We believe in clarity, integrity and commitment.",
    primary: "Schedule a Consultation",
    secondary: "Explore Our Practice",
    tag: "Clarity · Integrity · Commitment",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=90",
    icon: Landmark,
    eyebrow: "MANE & SHINDE ASSOCIATES",
    title: ["Thoughtful Counsel.", "Principled Advocacy."],
    description:
      "Dedicated legal counsel and thoughtful representation for individuals, businesses and organizations. We believe in clarity, integrity and commitment.",
    primary: "Schedule a Consultation",
    secondary: "Explore Our Practice",
    tag: "Clarity · Integrity · Commitment",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=2000&q=90",
    icon: Gavel,
    eyebrow: "MANE & SHINDE ASSOCIATES",
    title: ["Strategic Guidance.", "Lasting Confidence."],
    description:
      "Dedicated legal counsel and thoughtful representation for individuals, businesses and organizations. We believe in clarity, integrity and commitment.",
    primary: "Schedule a Consultation",
    secondary: "Explore Our Practice",
    tag: "Clarity · Integrity · Commitment",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const currentSlide = heroSlides[activeSlide];
  const Icon = currentSlide.icon;

  const nextSlide = useCallback(() => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }, []);

  const previousSlide = useCallback(() => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );
  }, []);

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    touchEndX.current = event.changedTouches[0].clientX;

    const difference = touchStartX.current - touchEndX.current;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextSlide();
      } else {
        previousSlide();
      }
    }
  };

  return (
    <section
      className="law-hero"
      aria-label="Law firm introduction"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-backgrounds" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-background ${
              activeSlide === index ? "is-active" : ""
            }`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          />
        ))}
      </div>

      <div className="hero-overlay" />

      <div className="hero-decoration hero-decoration-one" />
      <div className="hero-decoration hero-decoration-two" />

      <div className="hero-container">
        <div className="hero-content" key={currentSlide.id}>
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span>{currentSlide.eyebrow}</span>
          </div>

          <div className="hero-heading-wrap">
            <h1>
              {currentSlide.title.map((line, index) => (
                <span
                  className={`hero-title-line ${
                    index === 1 ? "hero-title-highlight" : ""
                  }`}
                  key={`${currentSlide.id}-${index}`}
                  style={{ "--line-index": index }}
                >
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <p className="hero-description">{currentSlide.description}</p>

          <div className="hero-buttons">
            <Link to="/contact" className="hero-primary-btn">
              <span>{currentSlide.primary}</span>
              <ArrowUpRight size={18} />
            </Link>

            <Link to="/practice-areas" className="hero-secondary-btn">
              <span>{currentSlide.secondary}</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hero-bottom-note">
            <span className="hero-note-icon">
              <ShieldCheck size={17} />
            </span>
            <span>{currentSlide.tag}</span>
          </div>
        </div>

        <div className="hero-visual" key={`visual-${currentSlide.id}`}>
          <div className="hero-image-frame">
            <div
              className="hero-image"
              style={{ backgroundImage: `url("${currentSlide.image}")` }}
              role="img"
              aria-label="Legal practice and justice"
            />

            <div className="hero-image-shade" />

            <div className="hero-image-topline">
              <span>MSA</span>
              <span>EST. WITH INTEGRITY</span>
            </div>

            <div className="hero-image-emblem">
              <Icon size={35} strokeWidth={1.35} />
            </div>

            <div className="hero-image-caption">
              <span>MANE &amp; SHINDE ASSOCIATES</span>
              <p>{currentSlide.tag}</p>
            </div>
          </div>

          <div className="hero-floating-seal">
            <Scale size={23} strokeWidth={1.4} />
            <span>JUSTICE</span>
            <small>WITH INTEGRITY</small>
          </div>

          <div className="hero-visual-outline" />
        </div>
      </div>

      <div className="hero-carousel-controls">
        <div className="hero-slide-count">
          <span className="hero-current-count">
            {String(activeSlide + 1).padStart(2, "0")}
          </span>
          <span className="hero-count-divider" />
          <span className="hero-total-count">
            {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="hero-pagination" aria-label="Choose a slide">
          {heroSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.id}
              className={`hero-dot ${activeSlide === index ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            >
              <span />
            </button>
          ))}
        </div>

        <div className="hero-arrows">
          <button
            type="button"
            className="hero-arrow"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            <ArrowLeft size={19} />
          </button>

          <button
            type="button"
            className="hero-arrow hero-arrow-next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>

      <div className="hero-bottom-line">
        <span
          style={{
            transform: `translateX(${activeSlide * 100}%)`,
          }}
        />
      </div>
    </section>
  );
}
