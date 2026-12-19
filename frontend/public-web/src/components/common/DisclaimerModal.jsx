// import { useState } from "react";
// import "../../styles/disclaimer.css";

// function DisclaimerModal() {
//   const [showDisclaimer, setShowDisclaimer] = useState(() => {
//     return sessionStorage.getItem("maneShindeDisclaimerAccepted") !== "true";
//   });

//   const handleProceed = () => {
//     sessionStorage.setItem("maneShindeDisclaimerAccepted", "true");
//     setShowDisclaimer(false);
//   };

//   if (!showDisclaimer) {
//     return null;
//   }

//   return (
//     <div className="disclaimer-overlay">
//       <div
//         className="disclaimer-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="disclaimer-title"
//       >
//         <div className="disclaimer-header">
//           <h2 id="disclaimer-title">DISCLAIMER</h2>
//         </div>

//         <div className="disclaimer-intro">
//           The Bar Council of India prohibits advocates from engaging in any form
//           of advertisement or solicitation. By accessing the Mane and Shinde
//           Associates website (our website), the user acknowledges that:
//         </div>

//         <div className="disclaimer-content">
//           <ul>
//             <li>
//               The user is voluntarily using our website to gain information
//               about us for their information and use. They also acknowledge that
//               there has been no attempt by us to advertise or solicit work.
//             </li>

//             <li>
//               Any information obtained or downloaded from our website does not
//               lead to the creation of an attorney-client relationship between
//               the Firm and the user.
//             </li>

//             <li>
//               The content on this website is for informational purposes only and
//               cannot be construed to be a form of legal opinion or legal advice.
//             </li>

//             <li>
//               Mane & Shinde Associates will not be held liable for any
//               consequences from actions taken based on the materials or
//               information provided on this website.
//             </li>
//             <li>
//               The Bar Council of India prohibits advocates from engaging in any
//               form of advertisement or solicitation. By accessing the Mane and
//               Shinde Associates website (our website), the user acknowledges
//               that:
//             </li>
//             <li>
//               The user is voluntarily using our website to gain information
//               about us for their information and use. They also acknowledge that
//               there has been no attempt by us to advertise or solicit work.
//             </li>
//             <li>
//               Any information obtained or downloaded from our website does not
//               lead to the creation of an attorney-client relationship between
//               the Firm and the user.
//             </li>
//             <li>
//               The content on this website is for informational purposes only and
//               cannot be construed to be a form of legal opinion or legal advice.
//             </li>
//             <li>
//               Mane and Shinde Associates will not be held liable for any
//               consequences from actions taken based on the materials or
//               information provided on this website.
//             </li>
//           </ul>
//         </div>

//         <div className="disclaimer-footer">
//           <button
//             type="button"
//             className="disclaimer-proceed-btn"
//             onClick={handleProceed}
//           >
//             Proceed to Website
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default DisclaimerModal;


import { useState } from "react";
import { Scale, ShieldCheck, ArrowUpRight } from "lucide-react";
import "../../styles/disclaimer.css";

function DisclaimerModal() {
  const [showDisclaimer, setShowDisclaimer] = useState(() => {
    return sessionStorage.getItem("maneShindeDisclaimerAccepted") !== "true";
  });

  const handleProceed = () => {
    sessionStorage.setItem("maneShindeDisclaimerAccepted", "true");
    setShowDisclaimer(false);
  };

  if (!showDisclaimer) {
    return null;
  }

  return (
    <div className="disclaimer-overlay">
      <div
        className="disclaimer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
      >
        <div className="disclaimer-top-decoration">
          <span className="disclaimer-decoration-line" />

          <span className="disclaimer-emblem">
            <Scale size={29} strokeWidth={1.4} />
          </span>

          <span className="disclaimer-decoration-line" />
        </div>

        <div className="disclaimer-firm-name">MANE, SHINDE &amp; ASSOCIATES</div>

        <span className="disclaimer-subtitle">
          ADVOCATES &amp; LEGAL CONSULTANTS
        </span>

        <div className="disclaimer-heading">
          <span className="disclaimer-small-label">IMPORTANT NOTICE</span>

          <h2 id="disclaimer-title">DISCLAIMER</h2>

          <span className="disclaimer-heading-line" />
        </div>

        <div className="disclaimer-content">
          <p className="disclaimer-intro">
            The Bar Council of India prohibits advocates from engaging in any
            form of advertisement or solicitation. By accessing the Mane and
            Shinde Associates website (our website), the user acknowledges that:
          </p>

          <ul className="disclaimer-list">
            <li>
              The user is voluntarily using our website to gain information
              about us for their information and use. They also acknowledge that
              there has been no attempt by us to advertise or solicit work.
            </li>

            <li>
              Any information obtained or downloaded from our website does not
              lead to the creation of an attorney-client relationship between
              the Firm and the user.
            </li>

            <li>
              The content on this website is for informational purposes only and
              cannot be construed to be a form of legal opinion or legal advice.
            </li>

            <li>
              Mane &amp; Shinde Associates will not be held liable for any
              consequences from actions taken based on the materials or
              information provided on this website.
            </li>
          </ul>
        </div>

        <div className="disclaimer-footer">
          <div className="disclaimer-privacy-note">
            <ShieldCheck size={17} />

            <span>Please read the complete disclaimer before proceeding.</span>
          </div>

          <button
            type="button"
            className="disclaimer-proceed-button"
            onClick={handleProceed}
          >
            <span>Proceed to Website</span>

            <span className="disclaimer-button-icon">
              <ArrowUpRight size={20} />
            </span>
          </button>

          <a href="/" className="disclaimer-home-link">
            Mane &amp; Shinde Associates
          </a>
        </div>
      </div>
    </div>
  );
}

export default DisclaimerModal;
