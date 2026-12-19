
// import { useEffect, useState } from 'react';

// import ContentTable from '../components/ContentTable';
// import ContentForm from '../components/ContentForm';

// import {
//   getContent,
//   createContent,
//   updateContent,
//   deleteContent,
// } from '../services/api';

// export default function ContentManagement({ section }) {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [showForm, setShowForm] = useState(false);
//   const [editingItem, setEditingItem] = useState(null);

//   const fetchData = async () => {
//     setLoading(true);

//     try {
//       const result = await getContent(section);
//       setData(Array.isArray(result) ? result : result.data || []);
//     } catch (error) {
//       console.error('Fetch content error:', error);
//       alert(
//         error.response?.data?.message ||
//         'Unable to fetch content'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [section]);

//   const handleAdd = () => {
//     setEditingItem(null);
//     setShowForm(true);
//   };

//   const handleEdit = (item) => {
//     setEditingItem(item);
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       'Are you sure you want to delete this content?'
//     );

//     if (!confirmed) return;

//     try {
//       await deleteContent(id);
//       await fetchData();
//       alert('Content deleted successfully');
//     } catch (error) {
//       alert(
//         error.response?.data?.message ||
//         'Unable to delete content'
//       );
//     }
//   };

//   const handleSave = async (formData) => {
//     setSaving(true);

//     try {
//       if (editingItem) {
//         await updateContent(editingItem._id, formData);
//         alert('Content updated successfully');
//       } else {
//         await createContent({
//           ...formData,
//           section,
//         });

//         alert('Content added successfully');
//       }

//       setShowForm(false);
//       setEditingItem(null);

//       await fetchData();
//     } catch (error) {
//       alert(
//         error.response?.data?.message ||
//         'Unable to save content'
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="management-page">

//       <div className="management-intro">
//         <div>
//           <h2>Manage {section.replaceAll('-', ' ')}</h2>
//           <p>
//             Add new entries, update existing information
//             or control what appears on your website.
//           </p>
//         </div>
//       </div>

//       <ContentTable
//         data={data}
//         loading={loading}
//         onAdd={handleAdd}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//       />

//       {showForm && (
//         <ContentForm
//           initialData={editingItem}
//           onSave={handleSave}
//           onClose={() => {
//             setShowForm(false);
//             setEditingItem(null);
//           }}
//           saving={saving}
//         />
//       )}

//     </div>
//   );
// }



import { useEffect, useState } from "react";

import ContentTable from "../components/ContentTable";
import ContentForm from "../components/ContentForm";

import {
  getContent,
  createContent,
  updateContent,
  deleteContent,
} from "../services/api";

export default function ContentManagement({ section, title }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const fetchData = async () => {
    setLoading(true);

    try {
      const result = await getContent(section);
      setData(Array.isArray(result) ? result : result.data || []);
    } catch (error) {
      console.error("Fetch content error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to fetch content"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [section]);

  const handleAdd = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this content?"
    );

    if (!confirmed) return;

    try {
      await deleteContent(id);
      await fetchData();
      alert("Content deleted successfully");
    } catch (error) {
      console.error("Delete content error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to delete content"
      );
    }
  };

  const handleSave = async (formData) => {
    setSaving(true);

    try {
      if (editingItem) {
        await updateContent(editingItem._id, {
          ...formData,
          type: section,
        });

        alert("Content updated successfully");
      } else {
        await createContent({
          ...formData,
          type: section,
        });

        alert("Content added successfully");
      }

      setShowForm(false);
      setEditingItem(null);

      await fetchData();
    } catch (error) {
      console.error("Save content error:", error);

      const message =
        error.response?.data?.message ||
        "Unable to save content";

      alert(Array.isArray(message) ? message.join(", ") : message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="management-page">
      <div className="management-intro">
        <div>
          <h2>Manage {title || section.replaceAll("-", " ")}</h2>

          <p>
            Add new entries, update existing information
            or control what appears on your website.
          </p>
        </div>
      </div>

      <ContentTable
        data={data}
        loading={loading}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        title={title || section}
      />

      {showForm && (
        <ContentForm
          initialData={editingItem}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditingItem(null);
          }}
          saving={saving}
          type={section}
        />
      )}
    </div>
  );
}
