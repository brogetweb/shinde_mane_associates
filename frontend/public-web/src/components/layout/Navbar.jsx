
// import { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { Menu, X } from "lucide-react";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [bookingOpen, setBookingOpen] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     date: "",
//     time: "",
//     platform: "Google Meet",
//     subject: "",
//   });


//   const closeMenu = () => setMenuOpen(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleBookingSubmit = (e) => {
//     e.preventDefault();

//     const recipient = "support@advocate.com";

//     const subject = encodeURIComponent(
//       "New Legal Consultation Request"
//     );

//     const body = encodeURIComponent(`
// New Consultation Request

// Name: ${formData.name}
// Email: ${formData.email}
// Phone: ${formData.phone}

// Preferred Date: ${formData.date}
// Preferred Time: ${formData.time}

// Meeting Platform: ${formData.platform}

// Consultation Subject:
// ${formData.subject}

// Please contact the client to confirm the appointment.
//     `);

//     window.location.href =
//       `mailto:${recipient}?subject=${subject}&body=${body}`;

//     setBookingOpen(false);

//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       date: "",
//       time: "",
//       platform: "Google Meet",
//       subject: "",
//     });
//   };

//   const today = new Date();
//   const minDate = [
//     today.getFullYear(),
//     String(today.getMonth() + 1).padStart(2, "0"),
//     String(today.getDate()).padStart(2, "0"),
//   ].join("-");

//   return (
//     <>
//       <header className="navbar">
//         <div className="navbar-container">

//           <Link
//             to="/"
//             className="navbar-brand"
//             onClick={closeMenu}
//           >
//             <strong>Mane & Shinde</strong>
//             <span>ASSOCIATES</span>
//           </Link>

//           <button
//             className="navbar-toggle"
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label="Toggle navigation"
//             aria-expanded={menuOpen}
//           >
//             {menuOpen ? <X /> : <Menu />}
//           </button>

//           <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
//             <li>
//               <NavLink to="/" end onClick={closeMenu}>
//                 Home
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/about" onClick={closeMenu}>
//                 About Us
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/practice-areas" onClick={closeMenu}>
//                 Practice Areas
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/our-expertise" onClick={closeMenu}>
//                 Our Expertise
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/team" onClick={closeMenu}>
//                 Our Team
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/insights" onClick={closeMenu}>
//                 Insights
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/careers" onClick={closeMenu}>
//                 Career
//               </NavLink>
//             </li>

//             <li>
//               <NavLink to="/contact" onClick={closeMenu}>
//                 Contact
//               </NavLink>
//             </li>
//           </ul>

//           <button
//             className="navbar-contact"
//             onClick={() => {
//               closeMenu();
//               setBookingOpen(true);
//             }}
//           >
//             Book a Consultation
//           </button>

//         </div>
//       </header>

//       {/* CONSULTATION BOOKING MODAL */}

//       {bookingOpen && (
//         <div
//           className="consultation-overlay"
//           onClick={(e) => {
//             if (e.target === e.currentTarget) {
//               setBookingOpen(false);
//             }
//           }}
//         >
//           <div className="consultation-modal">

//             <button
//               className="consultation-close"
//               onClick={() => setBookingOpen(false)}
//               aria-label="Close consultation form"
//             >
//               <X size={22} />
//             </button>

//             <div className="consultation-heading">
//               <span>MANE & SHINDE ASSOCIATES</span>

//               <h2>
//                 Book Your <strong>Consultation</strong>
//               </h2>

//               <p>
//                 Schedule an online consultation with our legal team.
//                 Choose your preferred date, time and meeting platform.
//               </p>
//             </div>

//             <form
//               className="consultation-form"
//               onSubmit={handleBookingSubmit}
//             >

//               <div className="consultation-field">
//                 <label>Full Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   placeholder="Enter your full name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="consultation-row">

//                 <div className="consultation-field">
//                   <label>Email Address *</label>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Enter your email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 <div className="consultation-field">
//                   <label>Phone Number *</label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     placeholder="Enter phone number"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//               </div>

//               <div className="consultation-row">

//                 <div className="consultation-field">
//                   <label>Preferred Date *</label>
//                   <input
//                     type="date"
//                     name="date"
//                     min={minDate}
//                     value={formData.date}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 <div className="consultation-field">
//                   <label>Preferred Time *</label>
//                   <input
//                     type="time"
//                     name="time"
//                     value={formData.time}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//               </div>

//               <div className="consultation-field">
//                 <label>Choose Meeting Platform *</label>

//                 <div className="consultation-platforms">

//                   <label className={`platform-option ${
//                     formData.platform === "Google Meet" ? "selected" : ""
//                   }`}>
//                     <input
//                       type="radio"
//                       name="platform"
//                       value="Google Meet"
//                       checked={formData.platform === "Google Meet"}
//                       onChange={handleChange}
//                     />
//                     <span className="platform-symbol">G</span>
//                     <span>Google Meet</span>
//                   </label>

//                   <label className={`platform-option ${
//                     formData.platform === "Zoom" ? "selected" : ""
//                   }`}>
//                     <input
//                       type="radio"
//                       name="platform"
//                       value="Zoom"
//                       checked={formData.platform === "Zoom"}
//                       onChange={handleChange}
//                     />
//                     <span className="platform-symbol zoom-symbol">Z</span>
//                     <span>Zoom Meeting</span>
//                   </label>

//                 </div>
//               </div>

//               <div className="consultation-field">
//                 <label>Briefly Describe Your Legal Matter *</label>
//                 <textarea
//                   name="subject"
//                   placeholder="Tell us briefly about your legal consultation requirements..."
//                   rows="4"
//                   value={formData.subject}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="consultation-submit"
//               >
//                 Submit Consultation Request
//               </button>

//               <p className="consultation-note">
//                 Your appointment will be confirmed by our team.
//                 The meeting link will be shared after confirmation.
//               </p>

//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default Navbar;



import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Scale, Sun, X } from "lucide-react";
import Logo from "../../assets/adv_logo.jpeg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    const attrTheme = document.documentElement.getAttribute("data-theme");
    if (attrTheme === "dark" || attrTheme === "light") return attrTheme;
    return localStorage.getItem("theme") || "light";
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    platform: "Google Meet",
    subject: "",
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const recipient = "support@advocate.com";

    const subject = encodeURIComponent(
      "New Legal Consultation Request"
    );

    const body = encodeURIComponent(`
New Consultation Request

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Preferred Date: ${formData.date}
Preferred Time: ${formData.time}

Meeting Platform: ${formData.platform}

Consultation Subject:
${formData.subject}

Please contact the client to confirm the appointment.
    `);

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

    setBookingOpen(false);

    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      platform: "Google Meet",
      subject: "",
    });
  };

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <>
      <header
        className={`law-navbar ${isScrolled ? "is-scrolled" : ""}`}
      >
        <div className="navbar-container">
          {/* <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <span className="logo-icon">
              <Scale size={24} strokeWidth={1.5} />
            </span>
            <span className="logo-text">
              <strong>Mane &amp; Shinde</strong>
              <span>ASSOCIATES</span>
            </span>
          </Link> */}
                    <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <img
              src={Logo}
              alt="Mane & Shinde Associates"
              className="navbar-logo-img"
            />
            <span className="logo-text">
              <strong>Mane &amp; Shinde</strong>
              <span>ASSOCIATES</span>
            </span>
          </Link>


          <nav
            className={`navbar-navigation ${menuOpen ? "mobile-open" : ""}`}
            aria-label="Primary navigation"
          >
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About Us
            </NavLink>

            <NavLink to="/practice-areas" onClick={closeMenu}>
              Practice Areas
            </NavLink>

            <NavLink to="/our-expertise" onClick={closeMenu}>
              Our Expertise
            </NavLink>

            <NavLink to="/team" onClick={closeMenu}>
              Our Team
            </NavLink>

            <NavLink to="/insights" onClick={closeMenu}>
              Insights
            </NavLink>

            <NavLink to="/careers" onClick={closeMenu}>
              Career
            </NavLink>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>

            <div className="mobile-nav-settings">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
              >
                {theme === "dark" ? (
                  <>
                    <Sun size={16} />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon size={16} />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              className="mobile-consultation"
              onClick={() => {
                closeMenu();
                setBookingOpen(true);
              }}
            >
              <span>Book a Consultation</span>
              <ArrowUpRight size={16} />
            </button>
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="consultation-btn"
              onClick={() => {
                closeMenu();
                setBookingOpen(true);
              }}
            >
              <span>Book a Consultation</span>
              <span className="consultation-icon">
                <ArrowUpRight size={14} />
              </span>
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* CONSULTATION BOOKING MODAL */}

      {bookingOpen && (
        <div
          className="consultation-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setBookingOpen(false);
            }
          }}
        >
          <div className="consultation-modal">
            <button
              type="button"
              className="consultation-close"
              onClick={() => setBookingOpen(false)}
              aria-label="Close consultation form"
            >
              <X size={22} />
            </button>

            <div className="consultation-heading">
              <span>MANE &amp; SHINDE ASSOCIATES</span>

              <h2>
                Book Your <strong>Consultation</strong>
              </h2>

              <p>
                Schedule an online consultation with our legal team.
                Choose your preferred date, time and meeting platform.
              </p>
            </div>

            <form
              className="consultation-form"
              onSubmit={handleBookingSubmit}
            >
              <div className="consultation-field">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="consultation-row">
                <div className="consultation-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="consultation-field">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="consultation-row">
                <div className="consultation-field">
                  <label>Preferred Date *</label>
                  <input
                    type="date"
                    name="date"
                    min={minDate}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="consultation-field">
                  <label>Preferred Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="consultation-field">
                <label>Choose Meeting Platform *</label>

                <div className="consultation-platforms">
                  <label
                    className={`platform-option ${
                      formData.platform === "Google Meet" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="platform"
                      value="Google Meet"
                      checked={formData.platform === "Google Meet"}
                      onChange={handleChange}
                    />
                    <span className="platform-symbol">G</span>
                    <span>Google Meet</span>
                  </label>

                  <label
                    className={`platform-option ${
                      formData.platform === "Zoom" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="platform"
                      value="Zoom"
                      checked={formData.platform === "Zoom"}
                      onChange={handleChange}
                    />
                    <span className="platform-symbol zoom-symbol">Z</span>
                    <span>Zoom Meeting</span>
                  </label>
                </div>
              </div>

              <div className="consultation-field">
                <label>Briefly Describe Your Legal Matter *</label>
                <textarea
                  name="subject"
                  placeholder="Tell us briefly about your legal consultation requirements..."
                  rows="4"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="consultation-submit"
              >
                Submit Consultation Request
              </button>

              <p className="consultation-note">
                Your appointment will be confirmed by our team.
                The meeting link will be shared after confirmation.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
