
// import { Quote, Star } from "lucide-react";
// import SectionHeading from "../common/SectionHeading";
// import useTestimonials from "../../hooks/useTestimonials";

// export default function TestimonialsSection() {
//   const { testimonials, loading, error } = useTestimonials();

//   return (
//     <section className="testimonials-section section-padding">
//       <div className="section-container">

//         <SectionHeading
//           eyebrow="Client Testimonials"
//           title="The trust of our clients is our greatest achievement."
//         />

//         {loading && (
//           <p className="testimonials-message">
//             Loading testimonials...
//           </p>
//         )}

//         {!loading && error && (
//           <p className="testimonials-message error-message">
//             {error}
//           </p>
//         )}

//         {!loading && !error && (
//           <div className="testimonials-grid">
//             {testimonials.length > 0 ? (
//               testimonials.map((item) => {
//                 const details = item.data || {};

//                 const clientName =
//                   details.name ||
//                   details.clientName ||
//                   item.title;

//                 const designation =
//                   details.designation ||
//                   details.position ||
//                   "";

//                 const message =
//                   details.message ||
//                   details.testimonial ||
//                   details.description ||
//                   "";

//                 const rating = Math.min(
//                   5,
//                   Math.max(0, Number(details.rating) || 5)
//                 );

//                 return (
//                   <article
//                     className="testimonial-card"
//                     key={item._id}
//                   >
//                     <div className="testimonial-top">
//                       <Quote size={30} />
                      
//                       <div className="testimonial-stars">
//                         {Array.from(
//                           { length: rating },
//                           (_, index) => (
//                             <Star
//                               key={index}
//                               size={16}
//                               fill="currentColor"
//                             />
//                           )
//                         )}
//                       </div>
//                     </div>

//                     <p className="testimonial-message">
//                       {message}
//                     </p>

//                     <div className="testimonial-author">
//                       {details.image && (
//                         <img
//                           src={details.image}
//                           alt={clientName}
//                           className="testimonial-avatar"
//                           loading="lazy"
//                         />
//                       )}

//                       <div>
//                         <h3>{clientName}</h3>

//                         {designation && (
//                           <span>{designation}</span>
//                         )}
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })
//             ) : (
//               <p className="testimonials-message">
//                 No testimonials available yet.
//               </p>
//             )}
//           </div>
//         )}

//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from "react";
import { Scale, Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import useTestimonials from "../../hooks/useTestimonials";
import { resolveMediaUrl } from "../../utils/mediaUrl";

export default function TestimonialsSection() {
  const { testimonials, loading, error } = useTestimonials();

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animate, setAnimate] = useState(true);

  const count = testimonials?.length || 0;

  useEffect(() => {
    if (count > 0 && current >= count) {
      setCurrent(0);
    }
  }, [count, current]);

  const changeSlide = (nextIndex) => {
    if (!count) return;
    setAnimate(false);

    window.setTimeout(() => {
      setCurrent(nextIndex);
      setAnimate(true);
    }, 160);
  };

  const prevTestimonial = () => {
    if (!count) return;
    changeSlide(current === 0 ? count - 1 : current - 1);
  };

  const nextTestimonial = () => {
    if (!count) return;
    changeSlide((current + 1) % count);
  };

  useEffect(() => {
    if (isPaused || count <= 1) return undefined;

    const interval = window.setInterval(() => {
      setAnimate(false);
      window.setTimeout(() => {
        setCurrent((previous) => (previous + 1) % count);
        setAnimate(true);
      }, 160);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [isPaused, count]);

  const activeItem = count > 0 ? testimonials[current] : null;
  const details = activeItem?.data || {};

  const clientName =
    details.name || details.clientName || activeItem?.title || "";

  const designation = details.designation || details.position || "";

  const message =
    details.message || details.testimonial || details.description || "";

  const rating = Math.min(5, Math.max(0, Number(details.rating) || 5));

  return (
    <section className="testimonial-section">
      <div className="testimonial-wrapper">
        <div
          className="testimonial-image-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <img
            className="testimonial-main-image"
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1100&q=90"
            alt="Professional legal library and law office"
            loading="lazy"
          />

          <div className="testimonial-image-shade" />

          <div className="testimonial-image-caption">
            <span>MANE, SHINDE &amp; ASSOCIATES</span>
            <small>A commitment to professional legal service</small>
          </div>

          <div className="testimonial-badge">
            <div className="badge-inner">
              <span className="badge-top">CLIENT</span>
              <Scale className="badge-icon" size={34} strokeWidth={1.3} />
              <span className="badge-bottom">TRUST</span>
            </div>
          </div>

          <div className="testimonial-image-decoration">
            <span>MSA</span>
          </div>
        </div>

        <div
          className="testimonial-content"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="testimonial-label">
            <span />
            Client Testimonials
          </div>

          <h2 className="testimonial-title">
            The trust of our clients is our greatest achievement.
          </h2>

          <Quote className="testimonial-quote-bg" />

          {loading ? (
            <p className="testimonial-review">Loading testimonials...</p>
          ) : error ? (
            <p className="testimonial-review">{error}</p>
          ) : activeItem ? (
            <>
              <div
                className={`testimonial-slide-content ${
                  animate ? "testimonial-slide-visible" : ""
                }`}
                aria-live="polite"
              >
                <div className="testimonial-review">{message}</div>

                <div className="testimonial-bottom">
                  <div className="testimonial-client">
                    {details.image && (
                      <img
                        className="testimonial-avatar"
                        src={resolveMediaUrl(details.image)}
                        alt={clientName}
                        loading="lazy"
                      />
                    )}

                    <div className="testimonial-client-info">
                      <h3>{clientName}</h3>
                      {designation && <p>{designation}</p>}

                      <div
                        className="testimonial-rating"
                        aria-label={`${rating} out of 5 stars`}
                      >
                        {Array.from({ length: rating }, (_, index) => (
                          <Star
                            key={index}
                            size={16}
                            fill="currentColor"
                            strokeWidth={1}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="testimonial-navigation">
                    <button
                      type="button"
                      className="testimonial-nav-btn"
                      onClick={prevTestimonial}
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft size={22} />
                    </button>

                    <button
                      type="button"
                      className="testimonial-nav-btn"
                      onClick={nextTestimonial}
                      aria-label="Next testimonial"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="testimonial-pagination">
                {testimonials.map((item, index) => (
                  <button
                    type="button"
                    key={item._id || index}
                    className={`testimonial-dot ${
                      current === index ? "active" : ""
                    }`}
                    onClick={() => changeSlide(index)}
                    aria-label={`Testimonial ${index + 1}`}
                    aria-current={current === index ? "true" : undefined}
                  />
                ))}

                <span className="testimonial-count">
                  {String(current + 1).padStart(2, "0")} <i />{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>
            </>
          ) : (
            <p className="testimonial-review">No testimonials available yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
