
// import { Pencil, Trash2, Plus } from 'lucide-react';

// export default function ContentTable({
//   data,
//   loading,
//   onEdit,
//   onDelete,
//   onAdd,
// }) {
//   return (
//     <div className="content-table-wrapper">

//       <div className="table-heading">
//         <div>
//           <h3>All Content</h3>
//           <p>Manage your website entries</p>
//         </div>

//         <button className="primary-button" onClick={onAdd}>
//           <Plus size={18} />
//           Add New
//         </button>
//       </div>

//       <div className="table-scroll">
//         <table className="content-table">

//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Description</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>

//             {loading ? (
//               <tr>
//                 <td colSpan="4" className="empty-state">
//                   Loading content...
//                 </td>
//               </tr>
//             ) : data.length === 0 ? (
//               <tr>
//                 <td colSpan="4" className="empty-state">
//                   No content found. Add your first entry.
//                 </td>
//               </tr>
//             ) : (
//               data.map((item) => (
//                 <tr key={item._id}>

//                   <td>
//                     <strong>{item.title}</strong>
//                   </td>

//                   <td className="description-cell">
//                     {item.description || '-'}
//                   </td>

//                   <td>
//                     <span
//                       className={
//                         item.published
//                           ? 'status published'
//                           : 'status draft'
//                       }
//                     >
//                       {item.published ? 'Published' : 'Draft'}
//                     </span>
//                   </td>

//                   <td>
//                     <div className="table-actions">

//                       <button
//                         className="edit-button"
//                         onClick={() => onEdit(item)}
//                         aria-label="Edit content"
//                       >
//                         <Pencil size={17} />
//                       </button>

//                       <button
//                         className="delete-button"
//                         onClick={() => onDelete(item._id)}
//                         aria-label="Delete content"
//                       >
//                         <Trash2 size={17} />
//                       </button>

//                     </div>
//                   </td>

//                 </tr>
//               ))
//             )}

//           </tbody>

//         </table>
//       </div>

//     </div>
//   );
// }


// wroking fine 
// import { Pencil, Trash2, Plus } from 'lucide-react';

// export default function ContentTable({
//   data,
//   loading,
//   onEdit,
//   onDelete,
//   onAdd,
//   title = 'Content',
// }) {
//   return (
//     <div className="content-table-wrapper">
//       <div className="table-heading">
//         <div>
//           <h3>All {title}</h3>
//           <p>Manage your existing {title.toLowerCase()} entries</p>
//         </div>

//         <button className="primary-button" onClick={onAdd}>
//           <Plus size={18} />
//           Add New {title}
//         </button>
//       </div>

//       <div className="table-scroll">
//         <table className="content-table">
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Slug</th>
//               <th>Description</th>
//               <th>Display Order</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan="6" className="empty-state">
//                   Loading content...
//                 </td>
//               </tr>
//             ) : data.length === 0 ? (
//               <tr>
//                 <td colSpan="6" className="empty-state">
//                   No {title.toLowerCase()} found. Add your first entry.
//                 </td>
//               </tr>
//             ) : (
//               data.map((item) => (
//                 <tr key={item._id}>
//                   <td>
//                     <strong>{item.title}</strong>
//                   </td>

//                   <td>{item.slug || '-'}</td>

//                   <td className="description-cell">
//                     {/* {item.data?.description || '-'} */}
//                     {item.data?.heroDescription ||
//   item.data?.previewDescription?.[0] ||
//   item.data?.aboutParagraphs?.[0] ||
//   item.data?.description ||
//   item.description ||
//   'No description available'}
//                   </td>

//                   <td>{item.displayOrder ?? 0}</td>

//                   <td>
//                     <span
//                       className={
//                         item.published
//                           ? 'status published'
//                           : 'status draft'
//                       }
//                     >
//                       {item.published ? 'Published' : 'Draft'}
//                     </span>
//                   </td>

//                   <td>
//                     <div className="table-actions">
//                       <button
//                         className="edit-button"
//                         onClick={() => onEdit(item)}
//                         aria-label="Edit content"
//                       >
//                         <Pencil size={17} />
//                       </button>

//                       <button
//                         className="delete-button"
//                         onClick={() => onDelete(item._id)}
//                         aria-label="Delete content"
//                       >
//                         <Trash2 size={17} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



import { useState } from 'react';
import { Pencil, Trash2, Plus, ChevronDown, ChevronUp } from 'lucide-react';

export default function ContentTable({
  data,
  loading,
  onEdit,
  onDelete,
  onAdd,
  title = 'Content',
}) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="content-table-wrapper">
      <div className="table-heading">
        <div>
          <h3>All {title}</h3>
          <p>Manage your existing {title.toLowerCase()} entries</p>
        </div>

        <button className="primary-button" onClick={onAdd}>
          <Plus size={18} />
          Add New {title}
        </button>
      </div>

      <div className="table-scroll">
        <table className="content-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Content Details</th>
              <th>Display Order</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  Loading content...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  No {title.toLowerCase()} found. Add your first entry.
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <>
                  <tr key={item._id}>
                    <td>
                      <strong>{item.title}</strong>
                    </td>

                    <td>{item.slug || '-'}</td>

                    <td>
                      <button
                        type="button"
                        className="details-button"
                        onClick={() => toggleDetails(item._id)}
                      >
                        {expandedId === item._id ? (
                          <>
                            Hide Details <ChevronUp size={16} />
                          </>
                        ) : (
                          <>
                            View All Data <ChevronDown size={16} />
                          </>
                        )}
                      </button>
                    </td>

                    <td>{item.displayOrder ?? 0}</td>

                    <td>
                      <span
                        className={
                          item.published
                            ? 'status published'
                            : 'status draft'
                        }
                      >
                        {item.published ? 'Published' : 'Draft'}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">
                        <button
                          className="edit-button"
                          onClick={() => onEdit(item)}
                          aria-label="Edit content"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => onDelete(item._id)}
                          aria-label="Delete content"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {expandedId === item._id && (
                    <tr key={`${item._id}-details`}>
                      <td colSpan="6">
                        <div className="content-details">
                          <h4>Complete Database Content</h4>

                          <div className="detail-grid">
                            <div className="detail-item">
                              <strong>Type</strong>
                              <span>{item.type || '-'}</span>
                            </div>

                            <div className="detail-item">
                              <strong>Title</strong>
                              <span>{item.title || '-'}</span>
                            </div>

                            <div className="detail-item">
                              <strong>Slug</strong>
                              <span>{item.slug || '-'}</span>
                            </div>

                            <div className="detail-item">
                              <strong>Published</strong>
                              <span>{item.published ? 'Yes' : 'No'}</span>
                            </div>

                            <div className="detail-item">
                              <strong>Display Order</strong>
                              <span>{item.displayOrder ?? 0}</span>
                            </div>
                          </div>

                          <h4>All Data Fields</h4>

                          <pre className="content-json">
                            {JSON.stringify(item.data || {}, null, 2)}
                          </pre>

                          <h4>Record Information</h4>

                          <div className="detail-grid">
                            <div className="detail-item">
                              <strong>Created At</strong>
                              <span>
                                {item.createdAt
                                  ? new Date(item.createdAt).toLocaleString()
                                  : '-'}
                              </span>
                            </div>

                            <div className="detail-item">
                              <strong>Updated At</strong>
                              <span>
                                {item.updatedAt
                                  ? new Date(item.updatedAt).toLocaleString()
                                  : '-'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
