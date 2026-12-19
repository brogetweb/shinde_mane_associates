// import { useEffect, useState } from "react";
// import SectionHeading from "../common/SectionHeading";
// import API from "../../services/api";

// export default function PanelAdvocatesSection() {
//   const [organisations, setOrganisations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchPanelAdvocates = async () => {
//       try {
//         const response = await API.get(
//           "/website-content/public/panel"
//         );

//         const records = Array.isArray(response.data)
//           ? response.data
//           : [];

//         const record = records.find(
//           (item) => item.slug === "panel-advocates"
//         );

//         setOrganisations(record?.data?.organisations || []);
//       } catch (err) {
//         console.error("Panel Advocates Error:", err);
//         setError("Unable to load panel advocates.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPanelAdvocates();
//   }, []);

//   return (
//     <section className="panel-advocates-section section-padding">
//       <div className="section-container">

//         <SectionHeading
//           eyebrow="Our Professional Associations"
//           title="Our Panel Advocates."
//           description="We value the professional relationships and trust established through our panel associations."
//         />

//         <div className="panel-advocates-grid">

//           {loading ? (
//             <p>Loading panel advocates...</p>
//           ) : error ? (
//             <p>{error}</p>
//           ) : organisations.length > 0 ? (
//             organisations.map((organisation, index) => (
//               <article className="panel-advocate-card" key={index}>

//                 <span className="panel-advocate-number">
//                   {String(index + 1).padStart(2, "0")}
//                 </span>

//                 <h3>{organisation}</h3>

//               </article>
//             ))
//           ) : (
//             <p>No panel advocates available.</p>
//           )}

//         </div>

//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import SectionHeading from "../common/SectionHeading";
import API from "../../services/api";
import { resolveMediaUrl } from "../../utils/mediaUrl";
import KrishnaKardeLogo from "../../assets/karde_logo.png";
import FarmandFieldLogo from "../../assets/farmandfield_logo.jpg";
import obenolChemicalsLogo from "../../assets/obenol_logo.png";
import deepkimayaFoundationLogo from "../../assets/deepkimaya_logo.jpeg";
import damodarUrbanLogo from "../../assets/damodar_logo.jpg";
import SaipurmUrbanNidhiLogo from "../../assets/sairupam_logo.jpg";
import AjitSinghMoneyLenderLogo from "../../assets/money_lender_logo.jpg";


const PANEL_IMAGES = [
  KrishnaKardeLogo,
  FarmandFieldLogo,
  obenolChemicalsLogo,
  deepkimayaFoundationLogo,
  damodarUrbanLogo,
  SaipurmUrbanNidhiLogo,
  AjitSinghMoneyLenderLogo,
];

function normalizeOrganisation(entry, index) {
  const fallbackImage = PANEL_IMAGES[index % PANEL_IMAGES.length];

  if (typeof entry === "string") {
    return { name: entry, image: fallbackImage };
  }

  return {
    name: entry?.name || entry?.title || entry?.organisation || "",
    image: resolveMediaUrl(entry?.image || entry?.logo) || fallbackImage,
  };
}

export default function PanelAdvocatesSection() {
  const [organisations, setOrganisations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPanelAdvocates = async () => {
      try {
        const response = await API.get("/website-content/public/panel");
        const records = Array.isArray(response.data) ? response.data : [];
        const record = records.find((item) => item.slug === "panel-advocates");
        const rawList = Array.isArray(record?.data?.organisations)
          ? record.data.organisations
          : [];

        const normalized = rawList
          .map((entry, idx) => normalizeOrganisation(entry, idx))
          .filter((item) => item.name);

        setOrganisations(normalized);
      } catch (err) {
        console.error("Panel Advocates Error:", err);
        setError("Unable to load panel advocates.");
      } finally {
        setLoading(false);
      }
    };

    fetchPanelAdvocates();
  }, []);

  const hasItems = !loading && !error && organisations.length > 0;
  const marqueeItems = hasItems ? [...organisations, ...organisations] : [];

  return (
    <section className="panel-advocates-section section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Our Professional Associations"
          title="Our Panel Advocates."
          description="We value the professional relationships and trust established through our panel associations."
        />

        {loading ? (
          <p className="panel-advocates-status">Loading panel advocates...</p>
        ) : error ? (
          <p className="panel-advocates-status">{error}</p>
        ) : hasItems ? (
          <div
            className="panel-advocates-marquee"
            role="region"
            aria-label="Our Panel Advocates"
          >
            <div
              className="panel-advocates-track"
              style={{ "--panel-count": organisations.length }}
            >
              {marqueeItems.map((organisation, index) => {
                const originalIndex = index % organisations.length;
                const isDuplicate = index >= organisations.length;

                return (
                  <div
                    className="panel-logo-slot"
                    key={`${originalIndex}-${index}`}
                    aria-hidden={isDuplicate ? "true" : undefined}
                  >
                    <figure className="panel-logo-entry">
                      <div className="panel-logo-img-wrap">
                        <img
                          src={organisation.image}
                          alt={isDuplicate ? "" : organisation.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src =
                              PANEL_IMAGES[originalIndex % PANEL_IMAGES.length];
                          }}
                        />
                      </div>

                      <figcaption className="panel-logo-caption">
                        <span className="panel-logo-no">
                          {String(originalIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="panel-logo-name">
                          {organisation.name}
                        </span>
                      </figcaption>
                    </figure>

                    <span className="panel-logo-sep" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="panel-advocates-status">
            No panel advocates available.
          </p>
        )}
      </div>
    </section>
  );
}
