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
