
import { resolveMediaUrl } from "../../utils/mediaUrl";

export default function TeamCard({ member }) {
  return (
    <article className="team-card">
      <div className="team-card-image">
        <img
          src={resolveMediaUrl(member.image)}
          alt={member.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.parentElement.classList.add(
              "team-image-fallback"
            );
          }}
        />

        <span className="team-image-initials" aria-hidden="true">
          {member.name
            .replace("Adv. ", "")
            .split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </span>
      </div>

      <div className="team-card-content">
        <span className="team-designation">
          {member.designation}
        </span>

        <h3>{member.name}</h3>

        {member.qualifications && (
          <p className="team-qualifications">
            {member.qualifications}
          </p>
        )}

        {member.expertise?.length > 0 && (
          <div className="team-expertise">
            <h4>Areas of Expertise</h4>

            <div className="team-expertise-list">
              {member.expertise.map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
