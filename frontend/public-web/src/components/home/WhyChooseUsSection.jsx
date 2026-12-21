import { useEffect, useRef } from "react";
import { ArrowUpRight, Scale } from "lucide-react";

const values = [
  {
    number: "01",
    title: "Legal Understanding",
    text: "A careful understanding of legal principles, facts and circumstances.",
  },
  {
    number: "02",
    title: "Integrity",
    text: "Professional conduct, honest communication and principled representation.",
  },
  {
    number: "03",
    title: "Strategic Thinking",
    text: "Focused legal strategies built around the objectives of each matter.",
  },
  {
    number: "04",
    title: "Client Communication",
    text: "Clear communication to help clients understand their legal position.",
  },
];

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(".philosophy-reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) =>
        element.classList.add("philosophy-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("philosophy-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="philosophy-section" ref={sectionRef}>
      <div className="philosophy-container">
        <div className="philosophy-left">
          <div className="philosophy-intro philosophy-reveal">
            <span className="philosophy-eyebrow">
              <span className="philosophy-eyebrow-line" />
              Our Philosophy
            </span>

            <h2>The principles behind every matter we undertake.</h2>

            <p>
              Our work is guided by a commitment to responsible advocacy, clarity
              and purposeful legal action.
            </p>
          </div>

          <div className="philosophy-image-wrap philosophy-reveal">
            <div className="philosophy-image-frame">
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=90"
                alt="Legal professionals reviewing important documents"
                loading="lazy"
              />
            </div>

            <div className="philosophy-image-decoration" />

            <div className="philosophy-image-caption">
              <div className="philosophy-caption-icon">
                <Scale size={23} strokeWidth={1.5} />
              </div>

              <div>
                <span>Our Commitment</span>
                <p>Principled Advocacy. Purposeful Action.</p>
              </div>

              <ArrowUpRight className="philosophy-caption-arrow" size={22} />
            </div>
          </div>
        </div>

        <div className="philosophy-right">
          <div className="philosophy-timeline">
            {values.map((value, index) => (
              <article
                className="philosophy-point philosophy-reveal"
                key={value.title}
                style={{
                  "--philosophy-delay": `${index * 140}ms`,
                }}
              >
                <div className="philosophy-marker">{value.number}</div>

                <div className="philosophy-point-content">
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
