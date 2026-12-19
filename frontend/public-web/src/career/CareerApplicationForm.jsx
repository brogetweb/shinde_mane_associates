
// import { useState } from "react";
// import { CheckCircle2, Upload, Send } from "lucide-react";
// import API from "../services/api";
// import "../styles/CareerApplicationForm.css"

// export default function CareerApplicationForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     dob: "",
//     phone: "",
//     email: "",
//     education: "",
//     experience: "",
//     message: "",
//   });

//   const [cv, setCv] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files?.[0];

//     setError("");
//     setSuccess("");

//     if (!selectedFile) {
//       setCv(null);
//       return;
//     }

//     const allowedExtensions = ["pdf", "doc", "docx"];

//     const extension = selectedFile.name
//       .split(".")
//       .pop()
//       .toLowerCase();

//     if (!allowedExtensions.includes(extension)) {
//       setCv(null);
//       e.target.value = "";
//       setError("Please upload a PDF, DOC or DOCX file.");
//       return;
//     }

//     if (selectedFile.size > 5 * 1024 * 1024) {
//       setCv(null);
//       e.target.value = "";
//       setError("CV file size must not exceed 5 MB.");
//       return;
//     }

//     setCv(selectedFile);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     if (!cv) {
//       setError("Please upload your CV.");
//       return;
//     }

//     const data = new FormData();

//     Object.entries(formData).forEach(([key, value]) => {
//       data.append(key, value);
//     });

//     data.append("cv", cv);

//     try {
//       setLoading(true);

//       const response = await API.post(
//         "/career-applications",
//         data,
//         {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   }
//       );

//       setSuccess(
//         response.data?.message ||
//         "Your application has been submitted successfully."
//       );

//       setFormData({
//         name: "",
//         dob: "",
//         phone: "",
//         email: "",
//         education: "",
//         experience: "",
//         message: "",
//       });

//       setCv(null);

//       const fileInput = document.getElementById("career-cv");

//       if (fileInput) {
//         fileInput.value = "";
//       }

//     } catch (err) {
//       console.error("Career Application Error:", err);

//       setError(
//         err.response?.data?.message ||
//         "Unable to submit your application. Please try again."
//       );

//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section
//       className="career-application-section section-padding"
//       id="career-contact"
//     >
//       <div className="section-container">

//         <div className="career-application-heading">
//           <span className="career-eyebrow">
//             JOIN OUR LEGAL TEAM
//           </span>

//           <h2>Career Application Form</h2>

//           <p>
//             Interested in working with Adv. Shinde & Mane Associates?
//             Complete the form below and share your details with us.
//           </p>
//         </div>

//         <form
//           className="career-application-form"
//           onSubmit={handleSubmit}
//         >

//           <div className="career-form-grid">

//             <div className="career-form-group">
//               <label htmlFor="career-name">
//                 Full Name <span>*</span>
//               </label>

//               <input
//                 id="career-name"
//                 type="text"
//                 name="name"
//                 placeholder="Enter your full name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="career-form-group">
//               <label htmlFor="career-dob">
//                 Date of Birth <span>*</span>
//               </label>

//               <input
//                 id="career-dob"
//                 type="date"
//                 name="dob"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 max={new Date().toISOString().split("T")[0]}
//                 required
//               />
//             </div>

//             <div className="career-form-group">
//               <label htmlFor="career-phone">
//                 Phone Number <span>*</span>
//               </label>

//              <input
//   id="career-phone"
//   type="tel"
//   name="phone"
//   placeholder="Enter your phone number"
//   value={formData.phone}
//   onChange={handleChange}
//   required
// />
//             </div>

//             <div className="career-form-group">
//               <label htmlFor="career-email">
//                 Email Address <span>*</span>
//               </label>

//               <input
//                 id="career-email"
//                 type="email"
//                 name="email"
//                 placeholder="Enter your email address"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="career-form-group">
//               <label htmlFor="career-education">
//                 Education / Qualification <span>*</span>
//               </label>

//               <input
//                 id="career-education"
//                 type="text"
//                 name="education"
//                 placeholder="e.g. LL.B., LL.M., B.A. LL.B."
//                 value={formData.education}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="career-form-group">
//               <label htmlFor="career-experience">
//                 Experience <span>*</span>
//               </label>

//               <input
//                 id="career-experience"
//                 type="text"
//                 name="experience"
//                 placeholder="e.g. Fresher / 2 Years"
//                 value={formData.experience}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="career-form-group career-form-full">
//               <label htmlFor="career-message">
//                 Message <span>*</span>
//               </label>

//               <textarea
//                 id="career-message"
//                 name="message"
//                 rows="5"
//                 placeholder="Tell us about yourself and the opportunity you are interested in..."
//                 value={formData.message}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="career-form-group career-form-full">
//               <label htmlFor="career-cv">
//                 Upload Your CV <span>*</span>
//               </label>

//               <label
//                 htmlFor="career-cv"
//                 className="career-file-upload"
//               >
//                 <Upload size={24} />

//                 <span>
//                   {cv ? cv.name : "Click here to upload your CV"}
//                 </span>

//                 <small>
//                   PDF, DOC or DOCX · Maximum 5 MB
//                 </small>

//                 <input
//                   id="career-cv"
//                   type="file"
//                   accept=".pdf,.doc,.docx"
//                   onChange={handleFileChange}
//                   required
//                 />
//               </label>
//             </div>

//           </div>

//           {error && (
//             <div className="career-form-message error">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="career-form-message success">
//               <CheckCircle2 size={20} />
//               {success}
//             </div>
//           )}

//           <button
//             type="submit"
//             className="career-submit-btn"
//             disabled={loading}
//           >
//             {loading ? "Submitting..." : "Submit Application"}

//             {!loading && <Send size={17} />}
//           </button>

//           <p className="career-form-note">
//             Fields marked with * are required. Your information
//             will be used for recruitment purposes.
//           </p>

//         </form>

//       </div>
//     </section>
//   );
// }

import { useState, useRef } from "react";
import { CheckCircle2, Upload, Send, FileText, X } from "lucide-react";
import API from "../services/api";
import "../styles/CareerApplicationForm.css";

const INITIAL_FORM_DATA = {
  name: "",
  dob: "",
  phone: "",
  email: "",
  education: "",
  experience: "",
  message: "",
};

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export default function CareerApplicationForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [cv, setCv] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const processSelectedFile = (selectedFile) => {
    setError("");
    setSuccess("");

    if (!selectedFile) {
      setCv(null);
      return;
    }

    const extension = selectedFile.name.split(".").pop()?.toLowerCase() || "";

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setCv(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setError("Please upload a PDF, DOC or DOCX file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
      setCv(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setError("CV file size must not exceed 5 MB.");
      return;
    }

    setCv(selectedFile);
  };

  const handleFileChange = (e) => {
    processSelectedFile(e.target.files?.[0]);
  };

  const handleClearFile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCv(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer?.files?.[0];
    if (droppedFile) {
      processSelectedFile(droppedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!cv) {
      setError("Please upload your CV.");
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append("cv", cv);

    try {
      setLoading(true);

      const response = await API.post("/career-applications", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccess(
        response.data?.message ||
          "Your application has been submitted successfully."
      );

      setFormData(INITIAL_FORM_DATA);
      setCv(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      console.error("Career Application Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to submit your application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <section
      className="career-application-section section-padding"
      id="career-contact"
    >
      <div className="section-container">
        <div className="career-application-heading">
          <span className="career-eyebrow">JOIN OUR LEGAL TEAM</span>
          <h2>Career Application Form</h2>
          <p>
            Interested in working with Adv. Shinde &amp; Mane Associates?
            Complete the dossier below and share your credentials with our
            chambers.
          </p>
          <span className="career-heading-rule" aria-hidden="true" />
        </div>

        <form
          className="career-application-form"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* BLOCK 01: PERSONAL & CONTACT DETAILS */}
          <fieldset className="career-form-block">
            <legend className="career-block-header">
              <span className="career-block-num">01</span>
              <span className="career-block-title">Candidate Profile</span>
            </legend>

            <div className="career-form-grid">
              <div className="career-form-group">
                <label htmlFor="career-name">
                  Full Name <span>*</span>
                </label>
                <input
                  id="career-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="career-form-group">
                <label htmlFor="career-dob">
                  Date of Birth <span>*</span>
                </label>
                <input
                  id="career-dob"
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div className="career-form-group">
                <label htmlFor="career-phone">
                  Phone Number <span>*</span>
                </label>
                <input
                  id="career-phone"
                  type="tel"
                  name="phone"
                  placeholder="e.g. +91 98230 XXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="career-form-group">
                <label htmlFor="career-email">
                  Email Address <span>*</span>
                </label>
                <input
                  id="career-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </fieldset>

          {/* BLOCK 02: QUALIFICATION & EXPERIENCE */}
          <fieldset className="career-form-block">
            <legend className="career-block-header">
              <span className="career-block-num">02</span>
              <span className="career-block-title">
                Legal Qualification &amp; Experience
              </span>
            </legend>

            <div className="career-form-grid">
              <div className="career-form-group">
                <label htmlFor="career-education">
                  Education / Qualification <span>*</span>
                </label>
                <input
                  id="career-education"
                  type="text"
                  name="education"
                  placeholder="e.g. LL.B., LL.M., B.A. LL.B."
                  value={formData.education}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="career-form-group">
                <label htmlFor="career-experience">
                  Experience <span>*</span>
                </label>
                <input
                  id="career-experience"
                  type="text"
                  name="experience"
                  placeholder="e.g. Fresher / 2 Years in Litigation"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </fieldset>

          {/* BLOCK 03: STATEMENT & CV UPLOAD */}
          <fieldset className="career-form-block career-form-block--last">
            <legend className="career-block-header">
              <span className="career-block-num">03</span>
              <span className="career-block-title">
                Chambers Note &amp; Curriculum Vitae
              </span>
            </legend>

            <div className="career-form-grid">
              <div className="career-form-group career-form-full">
                <label htmlFor="career-message">
                  Message <span>*</span>
                </label>
                <textarea
                  id="career-message"
                  name="message"
                  rows="5"
                  placeholder="Share your areas of legal interest, court or drafting background, and why you wish to practice with our chambers..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="career-form-group career-form-full">
                <label htmlFor="career-cv">
                  Upload Your CV <span>*</span>
                </label>

                <label
                  htmlFor="career-cv"
                  className={`career-file-upload ${
                    isDragging ? "is-dragging" : ""
                  } ${cv ? "has-file" : ""}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <span className="career-file-icon-ring" aria-hidden="true">
                    {cv ? <FileText size={22} /> : <Upload size={22} />}
                  </span>

                  <span className="career-file-label">
                    {cv
                      ? cv.name
                      : "Click or drag & drop your CV here to attach"}
                  </span>

                  <small className="career-file-meta">
                    {cv
                      ? `${formatFileSize(cv.size)} · Ready to submit`
                      : "PDF, DOC or DOCX · Maximum 5 MB"}
                  </small>

                  {cv && (
                    <button
                      type="button"
                      className="career-file-clear"
                      onClick={handleClearFile}
                      aria-label="Remove selected CV"
                    >
                      <X size={14} />
                      <span>Remove</span>
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    id="career-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
            </div>
          </fieldset>

          {error && (
            <div className="career-form-message error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="career-form-message success" role="status">
              <CheckCircle2 size={20} />
              <span>{success}</span>
            </div>
          )}

          <div className="career-form-footer">
            <button
              type="submit"
              className="career-submit-btn"
              disabled={loading}
            >
              <span>
                {loading ? "Submitting Dossier..." : "Submit Application"}
              </span>
              {!loading && <Send size={17} />}
            </button>

            <p className="career-form-note">
              Fields marked with <span>*</span> are required. Submitted
              credentials are reviewed confidentially by our chambers for
              recruitment purposes.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
