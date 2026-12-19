
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Scale,
  Shield,
  BriefcaseBusiness,
  Building2,
  Users,
  FileText,
  Landmark,
  Gavel,
  Handshake,
  Home,
  Receipt,
  HeartHandshake,
  X,
} from "lucide-react";

import "../../styles/PracticeAreaCard.css";

const iconMap = {
  Scale,
  Shield,
  BriefcaseBusiness,
  Building2,
  Users,
  FileText,
  Landmark,
  Gavel,
  Handshake,
  Home,
  Receipt,
  HeartHandshake,
};

export default function PracticeAreaCard({ area, index = 0 }) {
  const [showServices, setShowServices] = useState(false);

  const data = area?.data || area || {};

  const title = data.title || "Legal Practice";
  const description = data.description || "";
  const services = Array.isArray(data.services) ? data.services : [];

  const Icon = iconMap[data.icon] || Scale;

  // Close popup using Escape key and prevent background scrolling.
  useEffect(() => {
    if (!showServices) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowServices(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [showServices]);

  const getServiceTitle = (service) => {
    if (typeof service === "string") return service;

    return service?.title || service?.name || "Legal Service";
  };

  const getServiceDescription = (service) => {
    if (typeof service === "string") return "";

    return service?.description || service?.shortDescription || "";
  };

  return (
    <>
      {/* PRACTICE AREA CARD */}
      <article
        className="practice-card"
        style={{ "--card-index": index }}
      >
        <div className="practice-card-top">
          <span className="practice-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="practice-icon">
            <Icon size={25} strokeWidth={1.5} />
          </div>
        </div>

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="practice-card-actions">
          <button
            type="button"
            className="practice-explore-btn"
            onClick={() => setShowServices(true)}
          >
            Explore Services
            <ArrowUpRight size={17} />
          </button>

          <Link
            to={`/contact?practice=${encodeURIComponent(title)}`}
            className="practice-arrow"
            aria-label={`Enquire about ${title}`}
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </article>

      {/* SERVICES POPUP */}
      {showServices && (
        <div
          className="practice-modal-overlay"
          onClick={() => setShowServices(false)}
        >
          <div
            className="practice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="practice-modal-close"
              onClick={() => setShowServices(false)}
              aria-label="Close popup"
            >
              <X size={22} />
            </button>

            <span className="practice-modal-eyebrow">
              OUR LEGAL SERVICES
            </span>

            <div className="practice-modal-icon">
              <Icon size={30} strokeWidth={1.5} />
            </div>

            <h2 id="practice-modal-title">{title}</h2>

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

                    <div className="practice-modal-service-content">
                      <strong>{getServiceTitle(service)}</strong>

                      {getServiceDescription(service) && (
                        <p>{getServiceDescription(service)}</p>
                      )}
                    </div>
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
              onClick={() => setShowServices(false)}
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
