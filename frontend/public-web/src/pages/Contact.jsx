
// import { useState } from "react";
// import axios from "axios";
// import SectionHeading from "../components/common/SectionHeading";
// import { MapPin, Phone, Mail, Send, ArrowUpRight } from "lucide-react";

// const API_URL =
//   import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// const officeAddress =
//   "Shop No. 6, Vedika Complex, Aamdar Road, Near Satara Police Station, Chhatrapati Sambhajinagar, Maharashtra 431010, India";

// const mapQuery = encodeURIComponent(officeAddress);

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");

//     // Backend requires at least one contact method.
//     if (!formData.email.trim() && !formData.phone.trim()) {
//       setError("Please provide either your email address or phone number.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const payload = {
//         name: formData.name.trim(),
//         email: formData.email.trim(),
//         phone: formData.phone.trim(),
//         subject: formData.subject.trim(),
//         message: formData.message.trim(),
//       };

//       await axios.post(`${API_URL}/enquiries`, payload);

//       setSubmitted(true);

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         subject: "",
//         message: "",
//       });
//     } catch (err) {
//       console.error("Enquiry submission error:", err);

//       const message = err.response?.data?.message;

//       setError(
//         Array.isArray(message)
//           ? message.join(", ")
//           : message || "Unable to submit your enquiry. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="inner-page">
//       {/* PAGE HERO */}
//       <section className="page-hero">
//         <div className="section-container">
//           <span className="section-eyebrow">Connect With Us</span>

//           <h1>Let's begin a conversation.</h1>

//           <p>
//             Get in touch with our office for enquiries
//             regarding our legal services.
//           </p>
//         </div>
//       </section>

//       {/* CONTACT SECTION */}
//       <section className="section-padding contact-page-section">
//         <div className="section-container contact-page-grid">

//           {/* CONTACT INFORMATION */}
//           <div className="contact-information">
//             <SectionHeading
//               eyebrow="Contact"
//               title="We are here to help."
//               description="Reach out to us and share your enquiry. Our team can guide you regarding the next steps."
//             />

//             <div className="contact-info-item">
//               <MapPin />

//               <div>
//                 <h4>Office</h4>
//                 <p>{officeAddress}</p>
//               </div>
//             </div>

//             <div className="contact-info-item">
//               <Phone />

//               <div>
//                 <h4>Telephone</h4>
//                 <p>+91 9876543210</p>
//               </div>
//             </div>

//             <div className="contact-info-item">
//               <Mail />

//               <div>
//                 <h4>Email</h4>
//                 <p>support@advocate.com</p>
//               </div>
//             </div>

//             {/* GOOGLE MAP */}
//             <div className="contact-map-wrapper">
//               <div className="contact-map-heading">
//                 <h3>Find Our Office</h3>

//                 <a
//                   href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="map-directions-link"
//                 >
//                   Get Directions
//                   <ArrowUpRight size={16} />
//                 </a>
//               </div>

//               <iframe
//                 title="Adv. Shinde & Mane Associates Office Location"
//                 src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                 width="100%"
//                 height="300"
//                 style={{ border: 0 }}
//                 allowFullScreen
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               />
//             </div>
//           </div>

//           {/* CONTACT FORM */}
//           <form className="contact-form" onSubmit={handleSubmit}>
//             {submitted ? (
//               <div className="form-success">
//                 <h3>Thank you for your enquiry.</h3>

//                 <p>
//                   Your enquiry has been submitted successfully.
//                   Our team will get in touch with you.
//                 </p>

//                 <button
//                   type="button"
//                   className="button-primary"
//                   onClick={() => {
//                     setSubmitted(false);
//                     setError("");
//                   }}
//                 >
//                   Submit Another Enquiry
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <h3>Send us an enquiry</h3>

//                 {error && (
//                   <div className="form-error" role="alert">
//                     {error}
//                   </div>
//                 )}

//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Your Name</label>

//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Enter your name"
//                       maxLength={100}
//                       required
//                     />
//                   </div>

//                   <div className="form-group">
//                     <label>Email Address</label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="Enter your email"
//                     />
//                   </div>
//                 </div>

//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Phone Number</label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Enter your phone number"
//                       maxLength={20}
//                     />
//                   </div>

//                   <div className="form-group">
//                     <label>Subject</label>

//                     <input
//                       type="text"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       placeholder="Enquiry subject"
//                       maxLength={150}
//                     />
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label>Your Message</label>

//                   <textarea
//                     name="message"
//                     rows="5"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Write your enquiry here..."
//                     maxLength={5000}
//                     required
//                   />
//                 </div>

//                 <p className="form-disclaimer">
//                   Please avoid sharing confidential or sensitive
//                   information through this form.
//                 </p>

//                 <button
//                   type="submit"
//                   className="button-primary"
//                   disabled={loading}
//                 >
//                   {loading ? "Submitting..." : "Submit Enquiry"}
//                   {!loading && <Send size={16} />}
//                 </button>
//               </>
//             )}
//           </form>
//         </div>
//       </section>
//     </main>
//   );
// }


import { useState } from "react";
import axios from "axios";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  ArrowUpRight,
  ShieldCheck,
  Scale,
  RotateCcw,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const officeAddress =
  "Shop No. 6, Vedika Complex, Aamdar Road, Near Satara Police Station, Chhatrapati Sambhajinagar, Maharashtra 431010, India";

const telephone = "+91 9527691825";
const supportEmail = "advganeshkmane@gmail.com";

const mapQuery = encodeURIComponent(officeAddress);

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Backend requires at least one contact method.
    if (!formData.email.trim() && !formData.phone.trim()) {
      setError("Please provide either your email address or phone number.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      await axios.post(`${API_URL}/enquiries`, payload);

      setSubmitted(true);
      setFormData(initialFormState);
    } catch (err) {
      console.error("Enquiry submission error:", err);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="inner-page contact-page">
      <section className="contact-section">
        <div className="contact-container">
          {/* LEFT COLUMN: ENQUIRY FORM */}
          <div className="contact-form-column">
            <div className="contact-section-heading">
              <span className="contact-eyebrow">
                <span className="contact-eyebrow-line" />
                Connect With Us
              </span>

              <h1>Let&apos;s begin a conversation.</h1>

              <p>
                Get in touch with our office for enquiries regarding our legal
                services.
              </p>
            </div>

            {submitted ? (
              <div className="contact-form">
                <div className="contact-form-feedback" role="status">
                  <strong>Thank you for your enquiry.</strong> Your enquiry has
                  been submitted successfully. Our team will get in touch with
                  you.
                </div>

                <div className="contact-form-actions">
                  <button
                    type="button"
                    className="contact-reset-button"
                    onClick={handleReset}
                  >
                    <span>Submit Another Enquiry</span>
                    <span className="contact-button-icon">
                      <RotateCcw size={16} />
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                {error && (
                  <div className="contact-form-feedback" role="alert">
                    {error}
                  </div>
                )}

                <div className="contact-form-grid">
                  <div className="contact-field">
                    <input
                      type="text"
                      name="name"
                      aria-label="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <input
                      type="email"
                      name="email"
                      aria-label="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                    />
                  </div>

                  <div className="contact-field">
                    <input
                      type="tel"
                      name="phone"
                      aria-label="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      maxLength={20}
                    />
                  </div>

                  <div className="contact-field">
                    <input
                      type="text"
                      name="subject"
                      aria-label="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                      maxLength={150}
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <textarea
                    name="message"
                    rows="5"
                    aria-label="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your enquiry here..."
                    maxLength={5000}
                    required
                  />
                </div>

                <div className="contact-privacy">
                  <ShieldCheck size={16} strokeWidth={1.7} />
                  <span>
                    Please avoid sharing confidential or sensitive information
                    through this form.
                  </span>
                </div>

                <div className="contact-form-actions">
                  <button
                    type="submit"
                    className="contact-submit-button"
                    disabled={loading}
                  >
                    <span>
                      {loading ? "Submitting..." : "Submit Enquiry"}
                    </span>
                    <span className="contact-button-icon">
                      <Send size={15} />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: CONTACT INFORMATION */}
          <div className="contact-info-column">
            <span className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              Contact
            </span>

            <h2>We are here to help.</h2>

            <p className="contact-info-description">
              Reach out to us and share your enquiry. Our team can guide you
              regarding the next steps.
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <MapPin size={24} strokeWidth={1.6} />
              </div>

              <div className="contact-info-text">
                <strong>Office</strong>
                <span>{officeAddress}</span>
              </div>

              <ArrowUpRight size={18} className="contact-info-arrow" />
            </a>

            <a
              href={`tel:${telephone.replace(/\s+/g, "")}`}
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Phone size={24} strokeWidth={1.6} />
              </div>

              <div className="contact-info-text">
                <strong>Telephone</strong>
                <span>{telephone}</span>
              </div>

              <ArrowUpRight size={18} className="contact-info-arrow" />
            </a>

            <a
              href={`mailto:${supportEmail}`}
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Mail size={24} strokeWidth={1.6} />
              </div>

              <div className="contact-info-text">
                <strong>Email</strong>
                <span>{supportEmail}</span>
              </div>

              <ArrowUpRight size={18} className="contact-info-arrow" />
            </a>

            <div className="contact-map-wrapper">
              <div className="contact-map-heading">
                <h3>Find Our Office</h3>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-directions-link"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <iframe
                title="Adv. Shinde & Mane Associates Office Location"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                width="100%"
                height="280"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="contact-brand-signature">
              <div className="contact-brand-icon">
                <Scale size={16} strokeWidth={1.6} />
              </div>
              <span>ADV. SHINDE &amp; MANE ASSOCIATES</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
