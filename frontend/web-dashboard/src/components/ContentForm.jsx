
// import { useEffect, useState } from 'react';
// import { X } from 'lucide-react';

// const emptyForm = {
//   title: '',
//   description: '',
//   image: '',
//   content: {},
//   published: false,
//   order: 0,
// };

// export default function ContentForm({
//   initialData,
//   onSave,
//   onClose,
//   saving,
// }) {
//   const [form, setForm] = useState(emptyForm);
//   const [extraContent, setExtraContent] = useState('{}');
//   const [jsonError, setJsonError] = useState('');

//   useEffect(() => {
//     if (initialData) {
//       setForm({
//         ...emptyForm,
//         ...initialData,
//       });

//       setExtraContent(
//         JSON.stringify(initialData.content || {}, null, 2)
//       );
//     } else {
//       setForm(emptyForm);
//       setExtraContent('{}');
//     }

//     setJsonError('');
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox'
//         ? checked
//         : name === 'order'
//           ? Number(value)
//           : value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     try {
//       const parsedContent = JSON.parse(extraContent);

//       if (
//         !parsedContent ||
//         typeof parsedContent !== 'object' ||
//         Array.isArray(parsedContent)
//       ) {
//         throw new Error('Additional content must be a JSON object');
//       }

//       setJsonError('');

//       onSave({
//         ...form,
//         content: parsedContent,
//       });
//     } catch (error) {
//       setJsonError(error.message || 'Invalid JSON');
//     }
//   };

//   return (
//     <div className="modal-overlay">

//       <div className="content-modal">

//         <div className="modal-heading">
//           <div>
//             <h2>
//               {initialData ? 'Edit Content' : 'Add New Content'}
//             </h2>
//             <p>Enter the website content details below.</p>
//           </div>

//           <button onClick={onClose} className="close-button">
//             <X size={21} />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit}>

//           <label>Title *</label>
//           <input
//             name="title"
//             value={form.title}
//             onChange={handleChange}
//             placeholder="Enter title"
//             required
//           />

//           <label>Description</label>
//           <textarea
//             name="description"
//             value={form.description}
//             onChange={handleChange}
//             placeholder="Enter description"
//             rows="4"
//           />

//           <label>Image URL</label>
//           <input
//             name="image"
//             value={form.image}
//             onChange={handleChange}
//             placeholder="Enter image URL"
//           />

//           {form.image && (
//             <img
//               src={form.image}
//               alt="Preview"
//               className="image-preview"
//               onError={(e) => {
//                 e.currentTarget.style.display = 'none';
//               }}
//             />
//           )}

//           <label>Additional Content (JSON)</label>
//           <textarea
//             value={extraContent}
//             onChange={(e) => {
//               setExtraContent(e.target.value);
//               setJsonError('');
//             }}
//             rows="7"
//             className="json-input"
//             placeholder='{"designation":"Senior Advocate"}'
//           />

//           {jsonError && (
//             <p className="form-error">{jsonError}</p>
//           )}

//           <label>Display Order</label>
//           <input
//             type="number"
//             name="order"
//             value={form.order}
//             onChange={handleChange}
//           />

//           <label className="publish-toggle">
//             <input
//               type="checkbox"
//               name="published"
//               checked={form.published}
//               onChange={handleChange}
//             />
//             Publish on public website
//           </label>

//           <div className="modal-actions">

//             <button
//               type="button"
//               className="secondary-button"
//               onClick={onClose}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               className="primary-button"
//               disabled={saving}
//             >
//               {saving
//                 ? 'Saving...'
//                 : initialData
//                   ? 'Update Content'
//                   : 'Save Content'}
//             </button>

//           </div>

//         </form>

//       </div>
//     </div>
//   );
// }


//working 
// import { useEffect, useState } from 'react';
// import { X } from 'lucide-react';

// const emptyForm = {
//   type: 'practice-area',
//   title: '',
//   slug: '',
//   description: '',
//   image: '',
//   content: {},
//   published: false,
//   order: 0,
// };

// const CONTENT_TYPES = [
//   { value: 'about', label: 'About' },
//   { value: 'practice-area', label: 'Practice Area' },
//   { value: 'expertise', label: 'Expertise' },
//   { value: 'team', label: 'Team' },
//   { value: 'office', label: 'Office' },
//   { value: 'case-statistics', label: 'Case Statistics' },
//   { value: 'blog', label: 'Blog' },
//   { value: "media-event", label: "Media & Events" },
//   { value: "testimonial", label: "Testimonials" },
//   { value: 'achievements', label: 'Achievements' },
//   { value: 'panel', label: 'Panel' },
//   { value: 'firm-statistics', label: 'Firm Statistics' },
//   { value: 'career', label: 'Career' },
// ];

// export default function ContentForm({
//   initialData,
//   onSave,
//   onClose,
//   saving,
//   type,
// }) {
//   const [form, setForm] = useState(emptyForm);
//   const [extraContent, setExtraContent] = useState('{}');
//   const [jsonError, setJsonError] = useState('');

//   useEffect(() => {
//     if (initialData) {
//       const data = initialData.data || {};

//       setForm({
//         ...emptyForm,
//         type: initialData.type || type || emptyForm.type,
//         title: initialData.title || '',
//         slug: initialData.slug || '',
//         // description: data.description || '',
//         description:
//   data.heroDescription ||
//   data.previewDescription?.[0] ||
//   data.aboutParagraphs?.[0] ||
//   data.description ||
//   '',
//         image: data.image || '',
//         content: data,
//         published: Boolean(initialData.published),
//         order: initialData.displayOrder ?? 0,
//       });

//       setExtraContent(
//         JSON.stringify(data, null, 2)
//       );
//     } else {
//       setForm({
//         ...emptyForm,
//         type: type || emptyForm.type,
//       });
//       setExtraContent('{}');
//     }

//     setJsonError('');
//   }, [initialData, type]);

//   const handleChange = (e) => {
//     const { name, value, type: inputType, checked } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]:
//         inputType === 'checkbox'
//           ? checked
//           : name === 'order'
//             ? Number(value)
//             : value,
//     }));
//   };

//   const handleTitleChange = (value) => {
//     setForm((prev) => ({
//       ...prev,
//       title: value,
//       slug: initialData
//         ? prev.slug
//         : value
//             .toLowerCase()
//             .trim()
//             .replace(/[^a-z0-9]+/g, '-')
//             .replace(/^-|-$/g, ''),
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     try {
//       const parsedContent = JSON.parse(extraContent);

//       if (
//         !parsedContent ||
//         typeof parsedContent !== 'object' ||
//         Array.isArray(parsedContent)
//       ) {
//         throw new Error('Additional content must be a JSON object');
//       }

//       setJsonError('');

//       const finalData = {
//         ...parsedContent,
//         description: form.description,
//         image: form.image,
//       };

//       onSave({
//         type: form.type,
//         title: form.title.trim(),
//         slug: form.slug.trim(),
//         data: finalData,
//         published: form.published,
//         displayOrder: form.order,
//       });
//     } catch (error) {
//       setJsonError(error.message || 'Invalid JSON');
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="content-modal">
//         <div className="modal-heading">
//           <div>
//             <h2>
//               {initialData ? 'Edit Content' : 'Add New Content'}
//             </h2>
//             <p>Enter the website content details below.</p>
//           </div>

//           <button
//             type="button"
//             onClick={onClose}
//             className="close-button"
//           >
//             <X size={21} />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <label>Content Type *</label>
//           <select
//             name="type"
//             value={form.type}
//             onChange={handleChange}
//             required
//             disabled={Boolean(type)}
//           >
//             {CONTENT_TYPES.map((item) => (
//               <option key={item.value} value={item.value}>
//                 {item.label}
//               </option>
//             ))}
//           </select>

//           <label>Title *</label>
//           <input
//             name="title"
//             value={form.title}
//             onChange={(e) => handleTitleChange(e.target.value)}
//             placeholder="Enter title"
//             required
//           />

//           <label>Slug *</label>
//           <input
//             name="slug"
//             value={form.slug}
//             onChange={handleChange}
//             placeholder="enter-content-slug"
//             required
//           />

//           <label>Description</label>
//           <textarea
//             name="description"
//             value={form.description}
//             onChange={handleChange}
//             placeholder="Enter description"
//             rows="4"
//           />

//           <label>Image URL</label>
//           <input
//             name="image"
//             value={form.image}
//             onChange={handleChange}
//             placeholder="Enter image URL"
//           />

//           {form.image && (
//             <img
//               src={form.image}
//               alt="Preview"
//               className="image-preview"
//               onError={(e) => {
//                 e.currentTarget.style.display = 'none';
//               }}
//             />
//           )}

//           <label>Additional Content (JSON)</label>
//           <textarea
//             value={extraContent}
//             onChange={(e) => {
//               setExtraContent(e.target.value);
//               setJsonError('');
//             }}
//             rows="7"
//             className="json-input"
//             placeholder='{"designation":"Senior Advocate"}'
//           />

//           {jsonError && (
//             <p className="form-error">{jsonError}</p>
//           )}

//           <label>Display Order</label>
//           <input
//             type="number"
//             name="order"
//             min="0"
//             value={form.order}
//             onChange={handleChange}
//           />

//           <label className="publish-toggle">
//             <input
//               type="checkbox"
//               name="published"
//               checked={form.published}
//               onChange={handleChange}
//             />
//             Publish on public website
//           </label>

//           <div className="modal-actions">
//             <button
//               type="button"
//               className="secondary-button"
//               onClick={onClose}
//               disabled={saving}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               className="primary-button"
//               disabled={saving}
//             >
//               {saving
//                 ? 'Saving...'
//                 : initialData
//                   ? 'Update Content'
//                   : 'Save Content'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }


// for type specific form 

import { useEffect, useState } from "react";
import { X, Plus, Trash2, Upload } from "lucide-react";
import { uploadContentImage } from "../services/api";

/* =====================================================
   CONTENT TYPES
===================================================== */

const CONTENT_TYPES = [
  { value: "about", label: "About" },
  { value: "practice-area", label: "Practice Area" },
  { value: "expertise", label: "Expertise" },
  { value: "team", label: "Team" },
  { value: "office", label: "Office" },
  { value: "courts", label: "Courts & Authorities" },
  { value: "case-statistics", label: "Case Statistics" },
  { value: "blog", label: "Blog" },
  { value: "media-event", label: "Media & Events" },
  { value: "testimonial", label: "Testimonials" },
  { value: "achievements", label: "Achievements" },
  { value: "panel", label: "Panel Advocates" },
  { value: "firm-statistics", label: "Firm Statistics" },
  { value: "career", label: "Careers" },
];

/* =====================================================
   DEFAULT CONTENT STRUCTURES
===================================================== */

const DEFAULT_DATA = {
  about: {
    eyebrow: "ABOUT US",
    firmName: "",
    tagline: "",
    heroDescription: "",
    previewTitle: "",
    previewDescription: [],
    aboutTitle: "",
    aboutParagraphs: [],
    approachTitle: "",
    approachDescription: "",
    approachPoints: [
      { title: "", description: "" },
    ],
    practiceAreasTitle: "",
    practiceAreasDescription: "",
    practiceAreas: [],
    visionTitle: "",
    vision: "",
    missionTitle: "",
    mission: "",
    whyChooseTitle: "",
    whyChoose: [],
    commitmentTitle: "",
    commitment: "",
    closingLine: "",
  },

  "practice-area": {
    description: "",
    image: "",
  },

  expertise: {
    description: "",
    icon: "Scale",
    services: [],
  },

  team: {
    category: "lawyers",
    designation: "",
    qualifications: "",
    expertise: [],
    image: "",
  },

  office: {
    name: "",
    address: "",
    phone: "",
    mapQuery: "",
  },

  courts: {
    eyebrow: "Our Jurisdiction",
    title: "Courts, Tribunals & Authorities",
    description: "",
    items: [],
  },

  "case-statistics": {
    eyebrow: "Our Experience in Numbers",
    number: "0+",
    title: "Cases Handled",
    description: "",
  },

  blog: {
    category: "",
    description: "",
    image: "",
    date: "",
  },

  "media-event": {
    category: "",
    description: "",
    image: "",
    date: "",
    link: "",
  },

  testimonial: {
    name: "",
    designation: "",
    message: "",
    rating: 5,
    image: "",
  },

  achievements: {
    firmName: "",
    tagline: "",
    introduction: [],
    highlights: [
      { title: "", description: "" },
    ],
    caseExperienceTitle: "",
    caseExperienceIntroduction: "",
    caseExperienceDescription: "",
    criminalTitle: "",
    criminalExperience: [],
    specialStatutesTitle: "",
    specialStatutesIntroduction: "",
    specialStatutes: [],
    civilTitle: "",
    civilExperience: [],
    courtroomTitle: "",
    courtroomDescription: [],
    visionTitle: "",
    vision: "",
  },

  "firm-statistics": {
    statistics: [
      {
        number: 0,
        label: "",
        suffix: "+",
      },
    ],
  },

  panel: {
    organisations: [""],
  },

  career: {
    eyebrow: "BUILD YOUR LEGAL CAREER",
    title: "",
    description: "",
    careerPathTitle: "",
    careerPath: [
      {
        title: "",
        subtitle: "",
        branches: [],
      },
    ],
    opportunitiesTitle: "",
    opportunitiesDescription: "",
    opportunities: [
      {
        title: "",
        description: "",
        type: "Full Time",
      },
    ],
    whyWorkTitle: "",
    whyWorkSubtitle: "",
    whyWorkWithUs: [
      {
        title: "",
        description: "",
      },
    ],
    applicationTitle: "",
    applicationDescription: "",
    applicationEmail: "",
    applicationPhone: "",
  },
};

/* =====================================================
   ARRAY TEMPLATES
===================================================== */

const ARRAY_TEMPLATES = {
  approachPoints: {
    title: "",
    description: "",
  },

  highlights: {
    title: "",
    description: "",
  },

  items: {
    title: "",
    description: "",
  },

  statistics: {
    number: 0,
    label: "",
    suffix: "+",
  },

  careerPath: {
    title: "",
    subtitle: "",
    branches: [],
  },

  branches: {
    title: "",
    next: [],
  },

  opportunities: {
    title: "",
    description: "",
    type: "Full Time",
  },

  whyWorkWithUs: {
    title: "",
    description: "",
  },
};

const STRING_ARRAYS = [
  "previewDescription",
  "aboutParagraphs",
  "practiceAreas",
  "whyChoose",
  "services",
  "introduction",
  "criminalExperience",
  "specialStatutes",
  "civilExperience",
  "courtroomDescription",
  "organisations",
  "next",
  "expertise",
];

/* =====================================================
   HELPER FUNCTIONS
===================================================== */

const formatLabel = (key) => {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const clone = (value) => JSON.parse(JSON.stringify(value));

const createSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

const DEFAULT_SLUGS = {
  about: "about-us",
  courts: "courts-and-authorities",
  "case-statistics": "total-cases-handled",
  achievements: "achievements",
  "firm-statistics": "firm-statistics",
  panel: "panel-advocates",
  career: "careers",
};

const mergeDefaults = (defaults, existing) => {
  if (
    defaults &&
    typeof defaults === "object" &&
    !Array.isArray(defaults)
  ) {
    const actual =
      existing && typeof existing === "object" && !Array.isArray(existing)
        ? existing
        : {};

    const merged = {};

    for (const key of Object.keys(defaults)) {
      merged[key] = mergeDefaults(defaults[key], actual[key]);
    }

    for (const key of Object.keys(actual)) {
      if (!(key in merged)) {
        merged[key] = actual[key];
      }
    }

    return merged;
  }

  if (existing !== undefined && existing !== null) {
    return existing;
  }

  return defaults === undefined ? "" : clone(defaults);
};

const createArrayItem = (fieldKey, currentArray) => {
  if (ARRAY_TEMPLATES[fieldKey]) {
    return clone(ARRAY_TEMPLATES[fieldKey]);
  }

  if (STRING_ARRAYS.includes(fieldKey)) {
    return "";
  }

  if (currentArray.length > 0) {
    const firstItem = currentArray[0];

    if (Array.isArray(firstItem)) return [];
    if (firstItem && typeof firstItem === "object") return {};
    if (typeof firstItem === "number") return 0;
    if (typeof firstItem === "boolean") return false;

    return "";
  }

  return "";
};

/* =====================================================
   IMAGE FIELD
   Images are stored as Base64 in MongoDB.
===================================================== */


function ImageField({ value, onChange, contentType }) {
  const [imageError, setImageError] = useState("");
  const [uploading, setUploading] = useState(false);

  const API_ORIGIN = (
    import.meta.env.VITE_API_URL || "http://localhost:5000/api"
  ).replace(/\/api\/?$/, "");

  const imageUrl = value
    ? /^https?:\/\//i.test(value)
      ? value
      : `${API_ORIGIN}${value.startsWith("/") ? value : `/${value}`}`
    : "";

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);

      // Upload file separately to NestJS
      const uploadedUrl = await uploadContentImage(
        file,
        contentType || "general"
      );

      // Store only the returned URL in form state
      onChange(uploadedUrl);
    } catch (error) {
      console.error(
        "Image upload error:",
        error.response?.data || error
      );

      setImageError(
        error.response?.data?.message ||
        "Unable to upload image. Please try again."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div className="dynamic-field">
      <label>Image</label>

      <input
        type="text"
        value={value || ""}
        onChange={(e) => {
          onChange(e.target.value);
          setImageError("");
        }}
        placeholder="Enter image URL or upload an image"
      />

      <label className="image-upload-button">
        <Upload size={16} />
        {uploading ? "Uploading..." : "Upload Image"}

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          hidden
          disabled={uploading}
          onChange={handleUpload}
        />
      </label>

      {uploading && (
        <p className="dynamic-section-description">
          Uploading image to backend...
        </p>
      )}

      {imageError && (
        <p className="form-error">{imageError}</p>
      )}

      {imageUrl && (
        <div className="dynamic-image-preview">
          <img
            src={imageUrl}
            alt="Image preview"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <button
            type="button"
            className="remove-image-button"
            disabled={uploading}
            onClick={() => {
              onChange("");
              setImageError("");
            }}
          >
            <Trash2 size={15} />
            Remove Image
          </button>
        </div>
      )}
    </div>
  );
}


/* =====================================================
   RECURSIVE DATA EDITOR
===================================================== */

function DataEditor({
  fieldKey,
  value,
  onChange,
  contentType,
}) {
  const label = formatLabel(fieldKey);

  /* IMAGE */

  if (
    fieldKey.toLowerCase() === "image" &&
    typeof value === "string"
  ) {
    return (
      <ImageField
        value={value}
        onChange={onChange}
          contentType={contentType}
      />
    );
  }

  /* TEAM CATEGORY */

  if (
    fieldKey === "category" &&
    contentType === "team"
  ) {
    return (
      <div className="dynamic-field">
        <label>Team Category *</label>

        <select
          value={value || "lawyers"}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="lawyers">Lawyers</option>
          <option value="juniors">Juniors</option>
          <option value="staff">Staff</option>
        </select>
      </div>
    );
  }

  /* RATING */

  if (fieldKey === "rating") {
    return (
      <div className="dynamic-field">
        <label>Rating</label>

        <select
          value={value ?? 5}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          {[5, 4, 3, 2, 1].map((rating) => (
            <option key={rating} value={rating}>
              {rating} Star{rating > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>
    );
  }

  /* DATE */

  if (fieldKey === "date") {
    return (
      <div className="dynamic-field">
        <label>{label}</label>

        <input
          type="date"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }

  /* NUMBER */

  if (typeof value === "number") {
    return (
      <div className="dynamic-field">
        <label>{label}</label>

        <input
          type="number"
          value={value}
          onChange={(e) =>
            onChange(e.target.value === "" ? 0 : Number(e.target.value))
          }
        />
      </div>
    );
  }

  /* BOOLEAN */

  if (typeof value === "boolean") {
    return (
      <div className="dynamic-field">
        <label className="dynamic-checkbox">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => onChange(e.target.checked)}
          />
          {label}
        </label>
      </div>
    );
  }

  /* ARRAY */

  if (Array.isArray(value)) {
    return (
      <div className="dynamic-array">
        <div className="dynamic-array-heading">
          <label>{label}</label>

          <button
            type="button"
            className="add-item-button"
            onClick={() => {
              onChange([
                ...value,
                createArrayItem(fieldKey, value),
              ]);
            }}
          >
            <Plus size={15} />
            Add Item
          </button>
        </div>

        {value.length === 0 && (
          <p className="dynamic-empty">
            No items added yet. Click Add Item to begin.
          </p>
        )}

        {value.map((item, index) => (
          <div
            className="dynamic-array-item"
            key={`${fieldKey}-${index}`}
          >
            <div className="dynamic-array-item-heading">
              <span>
                {label} #{index + 1}
              </span>

              <button
                type="button"
                className="dynamic-remove-button"
                onClick={() => {
                  onChange(
                    value.filter((_, i) => i !== index)
                  );
                }}
              >
                <Trash2 size={15} />
                Remove
              </button>
            </div>

            <DataEditor
              fieldKey={
                item && typeof item === "object" && !Array.isArray(item)
                  ? `${fieldKey} Item`
                  : `${fieldKey} Item`
              }
              value={item}
              contentType={contentType}
              onChange={(newValue) => {
                const updated = [...value];
                updated[index] = newValue;
                onChange(updated);
              }}
            />
          </div>
        ))}
      </div>
    );
  }

  /* OBJECT */

  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value)
  ) {
    const entries = Object.entries(value);

    return (
      <div className="dynamic-object">
        <label className="dynamic-object-label">
          {label}
        </label>

        {entries.length === 0 && (
          <p className="dynamic-empty">
            No fields available.
          </p>
        )}

        {entries.map(([key, itemValue]) => (
          <DataEditor
            key={key}
            fieldKey={key}
            value={itemValue}
            contentType={contentType}
            onChange={(newValue) => {
              onChange({
                ...value,
                [key]: newValue,
              });
            }}
          />
        ))}

        <AddObjectField
          onAdd={(key) => {
            if (!key || Object.prototype.hasOwnProperty.call(value, key)) {
              return false;
            }

            onChange({
              ...value,
              [key]: "",
            });

            return true;
          }}
        />
      </div>
    );
  }

  /* STRING */

  const stringValue = value ?? "";

  const longText =
    typeof stringValue === "string" &&
    (
      stringValue.length > 100 ||
      /description|message|paragraph|introduction|vision|mission|commitment|experience|closing|tagline|subtitle/i.test(fieldKey)
    );

  return (
    <div className="dynamic-field">
      <label>{label}</label>

      {longText ? (
        <textarea
          rows={4}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      ) : (
        <input
          type="text"
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      )}
    </div>
  );
}

/* =====================================================
   ADD FIELD TO OBJECT
===================================================== */

function AddObjectField({ onAdd }) {
  const [show, setShow] = useState(false);
  const [fieldName, setFieldName] = useState("");

  const handleAdd = () => {
    const key = fieldName.trim();

    if (!key) return;

    const added = onAdd(key);

    if (added) {
      setFieldName("");
      setShow(false);
    }
  };

  return (
    <div className="add-object-field-wrapper">
      {!show ? (
        <button
          type="button"
          className="add-item-button"
          onClick={() => setShow(true)}
        >
          <Plus size={15} />
          Add Field
        </button>
      ) : (
        <div className="add-object-field">
          <input
            value={fieldName}
            onChange={(e) => setFieldName(e.target.value)}
            placeholder="Enter field name"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAdd();
              }
            }}
          />

          <button type="button" onClick={handleAdd}>
            Add
          </button>

          <button
            type="button"
            className="cancel-add-field"
            onClick={() => {
              setShow(false);
              setFieldName("");
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

/* =====================================================
   MAIN CONTENT FORM
===================================================== */

export default function ContentForm({
  initialData,
  onSave,
  onClose,
  saving,
  type,
}) {
  const [form, setForm] = useState({
    type: "practice-area",
    title: "",
    slug: "",
    published: false,
    order: 0,
  });

  const [content, setContent] = useState({});
  const [formError, setFormError] = useState("");

  /* INITIALISE FORM */

  useEffect(() => {
    const selectedType =
      initialData?.type || type || "practice-area";

    const defaults = DEFAULT_DATA[selectedType] || {};

    if (initialData) {
      const existingData = initialData.data || {};

      setForm({
        type: selectedType,
        title: initialData.title || "",
        slug: initialData.slug || "",
        published: Boolean(initialData.published),
        order: initialData.displayOrder ?? 0,
      });

      setContent(
        mergeDefaults(defaults, existingData)
      );
    } else {
      setForm({
        type: selectedType,
        title: "",
        slug: DEFAULT_SLUGS[selectedType] || "",
        published: false,
        order: 0,
      });

      setContent(clone(defaults));
    }

    setFormError("");
  }, [initialData, type]);

  /* COMMON FIELD CHANGE */

  const handleChange = (e) => {
    const {
      name,
      value,
      checked,
      type: inputType,
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        inputType === "checkbox"
          ? checked
          : name === "order"
            ? Number(value)
            : value,
    }));
  };

  /* CONTENT TYPE CHANGE */

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;

    setForm((previous) => ({
      ...previous,
      type: selectedType,
      title: "",
      slug: DEFAULT_SLUGS[selectedType] || "",
    }));

    setContent(
      clone(DEFAULT_DATA[selectedType] || {})
    );

    setFormError("");
  };

  /* TITLE AND AUTOMATIC SLUG */

  const handleTitleChange = (value) => {
    setForm((previous) => ({
      ...previous,
      title: value,
      slug: initialData
        ? previous.slug
        : DEFAULT_SLUGS[previous.type] || createSlug(value),
    }));
  };

  /* SAVE FORM */

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!form.title.trim()) {
      setFormError("Please enter a title.");
      return;
    }

    if (!form.slug.trim()) {
      setFormError("Please enter a slug.");
      return;
    }

    if (
      form.type === "team" &&
      !["lawyers", "juniors", "staff"].includes(content.category)
    ) {
      setFormError("Please select a valid team category.");
      return;
    }

    if (
      form.type === "testimonial" &&
      (Number(content.rating) < 1 || Number(content.rating) > 5)
    ) {
      setFormError("Testimonial rating must be between 1 and 5.");
      return;
    }

    onSave({
      type: form.type,
      title: form.title.trim(),
      slug: form.slug.trim(),
      data: content,
      published: form.published,
      displayOrder: form.order,
    });
  };

  /* UPDATE TOP LEVEL CONTENT FIELD */

  const updateContentField = (key, newValue) => {
    setContent((previous) => ({
      ...previous,
      [key]: newValue,
    }));
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="modal-overlay">
      <div className="content-modal dynamic-content-modal">

        {/* HEADER */}

        <div className="modal-heading">
          <div>
            <h2>
              {initialData ? "Edit Content" : "Add New Content"}
            </h2>

            <p>
              Manage the information displayed on your website.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="close-button"
            disabled={saving}
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* BASIC INFORMATION */}

          <div className="dynamic-form-section">
            <h3>Basic Information</h3>

            <div className="dynamic-field">
              <label>Content Type *</label>

              <select
                name="type"
                value={form.type}
                onChange={handleTypeChange}
                required
                disabled={Boolean(type) || Boolean(initialData)}
              >
                {CONTENT_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="dynamic-field">
              <label>
                {form.type === "team" ? "Member Name *" : "Title *"}
              </label>

              <input
                name="title"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter title"
                required
              />
            </div>

            <div className="dynamic-field">
              <label>Slug *</label>

              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="enter-content-slug"
                required
              />

              <small>
                Used to identify this content on your website.
              </small>
            </div>
          </div>

          {/* TYPE SPECIFIC FIELDS */}

          <div className="dynamic-form-section">
            <h3>
              {CONTENT_TYPES.find(
                (item) => item.value === form.type
              )?.label || "Content"} Details
            </h3>

            <p className="dynamic-section-description">
              These fields are saved inside the MongoDB data object.
            </p>

            {Object.keys(content).length > 0 ? (
              Object.entries(content).map(([key, value]) => (
                <DataEditor
                  key={key}
                  fieldKey={key}
                  value={value}
                  contentType={form.type}
                  onChange={(newValue) =>
                    updateContentField(key, newValue)
                  }
                />
              ))
            ) : (
              <p className="dynamic-empty">
                No additional fields have been configured.
              </p>
            )}

            <AddObjectField
              onAdd={(key) => {
                if (
                  !key ||
                  Object.prototype.hasOwnProperty.call(content, key)
                ) {
                  return false;
                }

                setContent((previous) => ({
                  ...previous,
                  [key]: "",
                }));

                return true;
              }}
            />
          </div>

          {/* PUBLISHING SETTINGS */}

          <div className="dynamic-form-section">
            <h3>Publishing Settings</h3>

            <div className="dynamic-field">
              <label>Display Order</label>

              <input
                type="number"
                name="order"
                min="0"
                value={form.order}
                onChange={handleChange}
              />

              <small>
                Lower numbers appear first on the public website.
              </small>
            </div>

            <label className="publish-toggle">
              <input
                type="checkbox"
                name="published"
                checked={form.published}
                onChange={handleChange}
              />

              Publish on public website
            </label>
          </div>

          {/* VALIDATION ERROR */}

          {formError && (
            <p className="form-error">
              {formError}
            </p>
          )}

          {/* FORM ACTIONS */}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : initialData
                  ? "Update Content"
                  : "Save Content"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
