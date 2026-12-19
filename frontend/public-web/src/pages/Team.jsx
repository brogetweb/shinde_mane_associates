// import SectionHeading from "../components/common/SectionHeading";
// import TeamCard from "../components/cards/TeamCard";
// import useTeamMembers from "../hooks/useTeamMembers";

// export default function Team() {
//   const { teamMembers, loading, error } = useTeamMembers();

//   return (
//     <main className="inner-page team-page">

//       {/* Page Hero */}
//       <section className="page-hero">
//         <div className="section-container">
//           <span className="section-eyebrow">Our People</span>

//           <h1>Meet Our Team</h1>

//           <p>
//             A dedicated team of legal professionals committed to
//             legal excellence, professional integrity and providing
//             trusted legal services to our clients.
//           </p>
//         </div>
//       </section>

//       {loading ? (
//         <section className="section-padding team-section">
//           <div className="section-container">
//             <p>Loading team members...</p>
//           </div>
//         </section>
//       ) : error ? (
//         <section className="section-padding team-section">
//           <div className="section-container">
//             <p>{error}</p>
//           </div>
//         </section>
//       ) : (
//         <>
//           {/* Senior Lawyers */}
//           {teamMembers.lawyers.length > 0 && (
//             <section className="section-padding team-section">
//               <div className="section-container">

//                 <SectionHeading
//                   eyebrow="Our Lawyers"
//                   title="Experience. Knowledge. Commitment."
//                   description="Meet the legal professionals who bring their knowledge, experience and dedication to every matter."
//                 />

//                 <div className="team-grid">
//                   {teamMembers.lawyers.map((member) => (
//                     <TeamCard
//                       key={member.id}
//                       member={member}
//                     />
//                   ))}
//                 </div>

//               </div>
//             </section>
//           )}

//           {/* Junior Associates */}
//           {teamMembers.juniors.length > 0 && (
//             <section className="section-padding team-section team-secondary-section">
//               <div className="section-container">

//                 <SectionHeading
//                   eyebrow="Our Associates"
//                   title="The next generation of legal professionals."
//                   description="Our junior associates contribute to the firm's work through research, preparation and professional support."
//                 />

//                 <div className="team-grid team-support-grid">
//                   {teamMembers.juniors.map((member) => (
//                     <TeamCard
//                       key={member.id}
//                       member={member}
//                     />
//                   ))}
//                 </div>

//               </div>
//             </section>
//           )}

//           {/* Office Staff */}
//           {teamMembers.staff.length > 0 && (
//             <section className="section-padding team-section">
//               <div className="section-container">

//                 <SectionHeading
//                   eyebrow="Our Support Team"
//                   title="The people behind our operations."
//                   description="Our office staff helps ensure smooth coordination and day-to-day support for the firm."
//                 />

//                 <div className="team-grid team-support-grid">
//                   {teamMembers.staff.map((member) => (
//                     <TeamCard
//                       key={member.id}
//                       member={member}
//                     />
//                   ))}
//                 </div>

//               </div>
//             </section>
//           )}
//         </>
//       )}

//     </main>
//   );
// }


import { Link } from "react-router-dom";
import { ArrowUpRight, Scale } from "lucide-react";
import useTeamMembers from "../hooks/useTeamMembers";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "MS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function TeamMemberCard({ member, index, fallbackLabel }) {
  const name = member?.name || "Team Member";
  const role = member?.role || member?.designation || fallbackLabel;
  // const image = member?.image || member?.photo || member?.avatar;
 const image = member?.image || member?.photo || member?.avatar;

const imageUrl = image
  ? image.startsWith("http")
    ? image
    : `http://localhost:5000${image.startsWith("/") ? image : `/${image}`}`
  : "";
  const memberKey = member?.id ?? member?._id ?? `${name}-${index}`;
  const formattedNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      className="our-team-card"
      style={{ "--team-index": index }}
    >
      <div className="our-team-card-visual">
       
     {imageUrl ? (
  <img
    src={imageUrl}
    alt={name}
    className="our-team-card-image"
    loading="lazy"
    onError={(e) => {
      console.error("Failed to load image:", imageUrl);
    }}
  />
) : (
          <div className="our-team-profile-placeholder" aria-hidden="true">
            <span className="our-team-placeholder-initials">
              {getInitials(name)}
            </span>
          </div>
        )}

        <div className="our-team-hover-content">
          <span className="our-team-hover-line" aria-hidden="true" />
          <h3>{name}</h3>
          <p>{role}</p>
          <span className="our-team-hover-label">
            MANE &amp; SHINDE ASSOCIATES
          </span>
          <div className="our-team-hover-icon" aria-hidden="true">
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>

      <div className="our-team-card-info">
        <span className="our-team-card-name">{name}</span>
        <span className="our-team-card-role">{role}</span>
        <span className="our-team-card-number">{formattedNumber}</span>
      </div>
    </article>
  );
}

export default function Team() {
  const { teamMembers, loading, error } = useTeamMembers();

  const lawyers = Array.isArray(teamMembers?.lawyers)
    ? teamMembers.lawyers
    : [];
  const juniors = Array.isArray(teamMembers?.juniors)
    ? teamMembers.juniors
    : [];
  const staff = Array.isArray(teamMembers?.staff) ? teamMembers.staff : [];

  return (
    <main className="inner-page team-page our-team-page">
      <section className="our-team-section">
        <div className="our-team-container">
          <header className="our-team-header">
            <div className="our-team-heading-content">
              <div className="our-team-eyebrow">
                <span>OUR PEOPLE</span>
                <span className="our-team-eyebrow-line" />
              </div>

              <h1>Meet Our Team</h1>

              <p>
                A dedicated team of legal professionals committed to legal
                excellence, professional integrity, and providing trusted legal
                services to our clients.
              </p>
            </div>

            <Link to="/contact" className="our-team-heading-button">
              <span>Consult Our Firm</span>
              <ArrowUpRight size={17} />
            </Link>
          </header>

          {loading ? (
            <p className="our-team-status">Loading team members...</p>
          ) : error ? (
            <p className="our-team-status">{error}</p>
          ) : (
            <>
              {/* Senior Lawyers */}
              {lawyers.length > 0 && (
                <div className="our-team-group">
                  <div className="our-team-group-heading">
                    <div className="our-team-eyebrow">
                      <span>OUR LAWYERS</span>
                      <span className="our-team-eyebrow-line" />
                    </div>
                    <h2>Experience. Knowledge. Commitment.</h2>
                    <p>
                      Meet the legal professionals who bring their knowledge,
                      experience, and dedication to every matter.
                    </p>
                  </div>

                  <div className="our-team-grid">
                    {lawyers.map((member, index) => (
                      <TeamMemberCard
                        key={member.id ?? member._id ?? `lawyer-${index}`}
                        member={member}
                        index={index}
                        fallbackLabel="Advocate"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Junior Associates */}
              {juniors.length > 0 && (
                <div className="our-team-group">
                  <div className="our-team-group-heading">
                    <div className="our-team-eyebrow">
                      <span>OUR ASSOCIATES</span>
                      <span className="our-team-eyebrow-line" />
                    </div>
                    <h2>The next generation of legal professionals.</h2>
                    <p>
                      Our junior associates contribute to the firm&apos;s work
                      through research, preparation, and professional support.
                    </p>
                  </div>

                  <div className="our-team-grid">
                    {juniors.map((member, index) => (
                      <TeamMemberCard
                        key={member.id ?? member._id ?? `junior-${index}`}
                        member={member}
                        index={index}
                        fallbackLabel="Junior Associate"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Office Staff */}
              {staff.length > 0 && (
                <div className="our-team-group">
                  <div className="our-team-group-heading">
                    <div className="our-team-eyebrow">
                      <span>OUR SUPPORT TEAM</span>
                      <span className="our-team-eyebrow-line" />
                    </div>
                    <h2>The people behind our operations.</h2>
                    <p>
                      Our office staff helps ensure smooth coordination and
                      day-to-day support for the firm.
                    </p>
                  </div>

                  <div className="our-team-grid">
                    {staff.map((member, index) => (
                      <TeamMemberCard
                        key={member.id ?? member._id ?? `staff-${index}`}
                        member={member}
                        index={index}
                        fallbackLabel="Office Staff"
                      />
                    ))}
                  </div>
                </div>
              )}

              {lawyers.length === 0 &&
                juniors.length === 0 &&
                staff.length === 0 && (
                  <p className="our-team-status">
                    No team members available at the moment.
                  </p>
                )}
            </>
          )}

          <footer className="our-team-bottom">
            <div className="our-team-bottom-brand">
              <Scale size={15} strokeWidth={1.6} />
              <span>MANE &amp; SHINDE ASSOCIATES</span>
            </div>
            <span className="our-team-bottom-tagline">
              LEGAL COUNSEL, LITIGATION &amp; ADVISORY
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
}
