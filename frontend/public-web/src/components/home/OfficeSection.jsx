// import {
//   Building2,
//   MapPin,
//   Phone,
//   ArrowUpRight,
// } from "lucide-react";

// import useOffices from "../../hooks/useOffices";

// export default function OfficeSection() {
//   const { offices, loading, error } = useOffices();

//   if (loading) {
//     return (
//       <section className="office-section section-padding">
//         <div className="section-container">
//           <p>Loading offices...</p>
//         </div>
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section className="office-section section-padding">
//         <div className="section-container">
//           <p>{error}</p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="office-section section-padding">
//       <div className="section-container">

//         <div className="office-heading">
//           <span className="section-eyebrow">Our Presence</span>
//           <h2>Visit Our Offices</h2>
//           <p>
//             We are committed to providing accessible legal
//             assistance through our offices in Maharashtra.
//             Visit us for professional legal consultation
//             and assistance.
//           </p>
//         </div>

//         <div className="office-grid">
//           {offices.length > 0 ? (
//             offices.map((office, index) => {
//               const details = office.data || {};

//               const name =
//                 details.name ||
//                 details.officeName ||
//                 office.title;

//               const address = details.address || "";
//               const phone = details.phone || "";
//               const mapQuery = details.mapQuery || address;

//               return (
//                 <article
//                   className="office-card"
//                   key={office._id}
//                 >
//                   <div className="office-card-top">
//                     <div className="office-icon">
//                       <Building2 size={28} strokeWidth={1.5} />
//                     </div>

//                     <span className="office-number">
//                       OFFICE {String(index + 1).padStart(2, "0")}
//                     </span>
//                   </div>

//                   <h3>{name}</h3>

//                   {address && (
//                     <div className="office-detail">
//                       <MapPin size={19} />
//                       <p>{address}</p>
//                     </div>
//                   )}

//                   {phone && (
//                     <div className="office-detail">
//                       <Phone size={18} />
//                       <a href={`tel:${phone}`}>
//                         +91 {phone}
//                       </a>
//                     </div>
//                   )}

//                   {mapQuery && (
//                     <a
//                       href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
//                         mapQuery
//                       )}`}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="office-directions"
//                     >
//                       Get Directions
//                       <ArrowUpRight size={18} />
//                     </a>
//                   )}
//                 </article>
//               );
//             })
//           ) : (
//             <p>No office information available.</p>
//           )}
//         </div>

//       </div>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { Building2, MapPin, Phone, ArrowUpRight } from "lucide-react";
import useOffices from "../../hooks/useOffices";


export default function OfficeSection() {
  const { offices, loading, error } = useOffices();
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
  }, [loading, offices]);

  const officeList = Array.isArray(offices) ? offices : [];

  if (loading) {
    return (
      <section
        className="office-section office-section-visible section-padding"
        ref={sectionRef}
      >
        <div className="office-container section-container">
          <p>Loading offices...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        className="office-section office-section-visible section-padding"
        ref={sectionRef}
      >
        <div className="office-container section-container">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`office-section section-padding ${
        visible ? "office-section-visible" : ""
      }`}
      ref={sectionRef}
    >
      <div className="office-container section-container">
        <div className="office-heading">
          <div className="office-eyebrow">
            <span />
            <span>Our Presence</span>
            <span />
          </div>

          <h2>
            Visit Our <em>Offices</em>
          </h2>

          <p>
            We are committed to providing accessible legal assistance through our
            offices in Maharashtra. Visit us for professional legal consultation
            and assistance.
          </p>

          <span className="office-heading-line" />
        </div>

        <div className="office-grid">
          {officeList.length > 0 ? (
            officeList.map((office, index) => {
              const details = office.data || {};

              const name =
                details.name || details.officeName || office.title;

              const address = details.address || "";
              const phone = details.phone || "";
              const mapQuery = details.mapQuery || address;
              const cleanPhone = String(phone).replace(/[^+\d]/g, "");

              return (
                <article
                  className="office-card"
                  key={office._id || index}
                  style={{ "--office-index": index }}
                >
                  <div className="office-card-top">
                    <div className="office-icon">
                      <Building2 size={28} strokeWidth={1.5} />
                    </div>

                    <span className="office-number">
                      OFFICE {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{name}</h3>

                  {address && (
                    <div className="office-detail">
                      <MapPin
                        size={19}
                        className="office-detail-icon"
                        aria-hidden="true"
                      />
                      <p>{address}</p>
                    </div>
                  )}

                  {phone && (
                    <a
                      href={`tel:${cleanPhone}`}
                      className="office-detail office-phone"
                    >
                      <Phone
                        size={18}
                        className="office-detail-icon"
                        aria-hidden="true"
                      />
                      <span>+91 {phone}</span>
                    </a>
                  )}

                  {mapQuery && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        mapQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="office-directions"
                    >
                      <span>Get Directions</span>
                      <ArrowUpRight size={18} />
                    </a>
                  )}

                  <div className="office-card-decoration" aria-hidden="true" />
                </article>
              );
            })
          ) : (
            <p>No office information available.</p>
          )}
        </div>
      </div>
    </section>
  );
}
