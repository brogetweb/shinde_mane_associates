import { useState } from "react";
import { Link } from "react-router-dom";
import useInsights from "../hooks/useInsights";
import { resolveMediaUrl } from "../utils/mediaUrl";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Newspaper,
  Scale,
} from "lucide-react";


export default function Insights() {
  const [activeTab, setActiveTab] = useState("blog");

  const { insights, loading, error } = useInsights(activeTab);

  const tabs = [
    { label: "Blogs & Articles", value: "blog", icon: BookOpen },
    { label: "Media & Events", value: "media-event", icon: Newspaper },
  ];

  const items = Array.isArray(insights) ? insights : [];

  return (
    <main className="inner-page insights-page">
      <section className="insights-section">
        <div className="insights-container">
          {/* Heading */}
          <div className="insights-heading">
            <span className="insights-eyebrow">Knowledge &amp; Perspectives</span>

            <h1>
              Legal <span>Insights</span>
            </h1>

            <p>
              Perspectives on legal developments, business, rights and matters of
              law.
            </p>

            <div className="insights-heading-ornament" aria-hidden="true">
              <span />
              <Scale size={18} strokeWidth={1.5} />
              <span />
            </div>
          </div>

          {/* Tabs */}
          <div className="insights-tabs-wrapper">
            <div className="insights-tabs" role="tablist">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.value;

                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`insights-tab ${isActive ? "active" : ""}`}
                    onClick={() => setActiveTab(tab.value)}
                  >
                    <Icon size={17} strokeWidth={1.6} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="insights-tab-caption">
              <span>
                {activeTab === "blog"
                  ? "KNOWLEDGE & PERSPECTIVES — BLOGS & ARTICLES"
                  : "OUR PRESENCE & ACTIVITIES — MEDIA & EVENTS"}
              </span>

              {!loading && !error && (
                <span className="insights-count">
                  {items.length} {items.length === 1 ? "ITEM" : "ITEMS"}
                </span>
              )}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="insights-message">
              Loading{" "}
              {activeTab === "blog" ? "blogs and articles" : "media and events"}
              ...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="insights-message error-message">{error}</div>
          )}

          {/* Grid */}
          {!loading && !error && (
            <>
              {items.length > 0 ? (
                <div className="insights-grid" key={activeTab}>
                  {items.map((item, index) => {
                    const details = item.data || {};
                    const CardIcon =
                      activeTab === "blog" ? BookOpen : Newspaper;

                    const image =
                      details.image ||
                      details.coverImage ||
                      details.thumbnail ||
                      "";

                    const description =
                      details.description ||
                      details.excerpt ||
                      details.summary ||
                      "";

                    const category =
                      details.category ||
                      (activeTab === "blog"
                        ? "LEGAL PERSPECTIVE"
                        : "MEDIA & EVENTS");

                    const date = details.date || item.createdAt;
                    const formattedDate = date
                      ? new Date(date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "";

                    const targetLink =
                      details.link ||
                      (item.slug ? `/insights/${item.slug}` : "");
                    const isExternal =
                      typeof targetLink === "string" &&
                      /^https?:\/\//i.test(targetLink);

                    return (
                      <article
                        className="insights-card"
                        key={item._id || item.id || index}
                        style={{ "--insights-index": index }}
                      >
                        {image && (
                          <figure className="insights-card-image">
                            <img
                              src={resolveMediaUrl(image)}
                              alt={item.title}
                              loading="lazy"
                            />
                            <div className="insights-card-image-overlay" />
                            <span className="insights-card-category">
                              {category}
                            </span>
                          </figure>
                        )}

                        <div className="insights-card-icon" aria-hidden="true">
                          <CardIcon size={28} strokeWidth={1.5} />
                        </div>

                        <div className="insights-card-content">
                          {formattedDate && (
                            <span className="insights-card-date">
                              <Calendar size={13} strokeWidth={1.6} />
                              <span>{formattedDate}</span>
                            </span>
                          )}

                          <h2>{item.title}</h2>

                          {description && <p>{description}</p>}

                          {targetLink &&
                            (isExternal ? (
                              <a
                                href={targetLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="insights-read-more"
                              >
                                <span>Read More</span>
                                <ArrowUpRight size={16} />
                              </a>
                            ) : (
                              <Link
                                to={targetLink}
                                className="insights-read-more"
                              >
                                <span>Read More</span>
                                <ArrowUpRight size={16} />
                              </Link>
                            ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="insights-message">
                  No{" "}
                  {activeTab === "blog"
                    ? "blogs or articles"
                    : "media or events"}{" "}
                  available yet.
                </div>
              )}
            </>
          )}

          {/* Bottom Line */}
          <div className="insights-bottom-line">
            <span>ADV. SHINDE &amp; MANE ASSOCIATES</span>
            <span>LEGAL ANALYSIS, ARTICLES &amp; DISPATCHES</span>
          </div>
        </div>
      </section>
    </main>
  );
}
