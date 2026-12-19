
// import { Link } from "react-router-dom";
// import {
//   Video,
//   Globe,
//   Share2,
//     MessageCircle,
//     AtSign,
// } from "lucide-react";

// function Footer() {
//   const socialLinks = [
//     {
//       name: "Instagram",
//       icon: AtSign,
//       url: "https://www.instagram.com/",
//     },
//     {
//       name: "Facebook",
//       icon: Globe,
//       url: "https://www.facebook.com/",
//     },
//     {
//       name: "LinkedIn",
//       icon: MessageCircle,
//       url: "https://www.linkedin.com/",
//     },
//     {
//       name: "YouTube",
//       icon: Video,
//       url: "https://www.youtube.com/",
//     },
//     {
//       name: "Twitter",
//       icon: Share2,
//       url: "https://x.com/",
//     },
//   ];

//   return (
//     <footer className="footer">
//       <div className="footer-container">

//         <div className="footer-brand">
//           <strong>Mane & Shinde Associates</strong>
//           <span>COMMITTED TO JUSTICE</span>

//           <p>
//             Providing thoughtful legal guidance and professional
//             representation with integrity, dedication and care.
//           </p>

//           {/* SOCIAL MEDIA LINKS */}
//           <div className="footer-social">
//             <h3>FOLLOW US</h3>

//             <div className="social-icons">
//               {socialLinks.map((social) => {
//                 const Icon = social.icon;

//                 return (
//                   <a
//                     key={social.name}
//                     href={social.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     aria-label={social.name}
//                     title={social.name}
//                   >
//                     <Icon size={19} />
//                   </a>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         <div className="footer-column">
//           <h3>QUICK LINKS</h3>
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/about">About Us</Link></li>
//             <li><Link to="/team">Our Team</Link></li>
//             <li><Link to="/contact">Contact</Link></li>
//           </ul>
//         </div>

//         <div className="footer-column">
//           <h3>OUR SERVICES</h3>
//           <ul>
//             <li><Link to="/practice-areas">Civil Litigation</Link></li>
//             <li><Link to="/practice-areas">Corporate Law</Link></li>
//             <li><Link to="/practice-areas">Property Law</Link></li>
//             <li><Link to="/practice-areas">Arbitration</Link></li>
//           </ul>
//         </div>

//         <div className="footer-column">
//           <h3>GET IN TOUCH</h3>
//           <p>Email: support@advocate.com</p>
//           <p>Phone: 9876543210</p>
//           <p>
//             Address: Shop No. 6, Vedika Complex, Aamdar Road,
//             Near Satara Police Station, Chhatrapati Sambhajinagar - 431010
//           </p>
//         </div>

//       </div>

//       <div className="footer-bottom">
//         <p>
//           © {new Date().getFullYear()} Mane & Shinde Associates.
//           All rights reserved.
//         </p>

//         <p>Committed to Justice. Driven by Integrity.</p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;


import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  AtSign,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  Share2,
  Video,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/adv.ganesh_k_mane_302_420?utm_source=qr&cnvx=MXM2ZWV6bXdwM2Mydg==",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/adv-ganesh-mane-2a2395199?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="msa-footer">
      <section className="msa-newsletter">
        <div className="msa-newsletter-inner">
          <div className="msa-newsletter-content">
            <span className="msa-footer-eyebrow">Stay Informed</span>

            <h2>Legal insights. Important updates.</h2>
            <p>Subscribe to receive news and updates from our firm.</p>
          </div>

          <form className="msa-newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              placeholder="Enter your email address"
              aria-label="Enter your email address"
              required
            />

            <button type="submit">
              Subscribe
              <ArrowUpRight size={17} />
            </button>

            {message && (
              <span className="msa-newsletter-message" role="status">
                {message}
              </span>
            )}
          </form>
        </div>
      </section>

      <div className="msa-footer-main">
        <div className="msa-footer-container">
          <div className="msa-footer-column msa-footer-links">
            <h3>QUICK LINKS</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/team">Our Team</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="msa-footer-column msa-footer-services">
            <h3>OUR SERVICES</h3>

            <Link to="/practice-areas">Civil Litigation</Link>
            <Link to="/practice-areas">Corporate Law</Link>
            <Link to="/practice-areas">Property Law</Link>
            <Link to="/practice-areas">Arbitration</Link>
          </div>

          <div className="msa-footer-brand">
            <Link to="/" className="msa-footer-logo">
              <div className="msa-footer-logo-icon">
                <Scale size={34} strokeWidth={1.35} />
              </div>

              <span className="msa-footer-logo-name">
                Mane &amp; Shinde
                <small>ASSOCIATES</small>
              </span>
            </Link>

            <span className="msa-footer-brand-tagline">
              COMMITTED TO JUSTICE
            </span>

            <p>
              Providing thoughtful legal guidance and professional representation
              with integrity, dedication and care.
            </p>

            <div className="msa-footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="msa-footer-contact">
            <div className="msa-contact-item">
              <span className="msa-contact-icon">
                <MapPin size={20} />
              </span>

              <div>
                <h3>Location</h3>
                <p>
                  Shop No. 6, Vedika Complex, Aamdar Road, Near Satara Police
                  Station, Chhatrapati Sambhajinagar - 431010
                </p>
              </div>
            </div>

            <div className="msa-contact-item">
              <span className="msa-contact-icon">
                <Phone size={19} />
              </span>

              <div>
                <h3>Phone</h3>
                <a href="tel:9876543210"> 9527691825</a>
              </div>
            </div>

            <div className="msa-contact-item">
              <span className="msa-contact-icon">
                <Mail size={19} />
              </span>

              <div>
                <h3>Email</h3>
                <a href="mailto:support@advocate.com">advganeshkmane@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="msa-footer-bottom">
        <div className="msa-footer-bottom-inner">
          <p>
            © {currentYear} Mane &amp; Shinde Associates. All rights reserved.
          </p>

          <p>Committed to Justice. Driven by Integrity.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
