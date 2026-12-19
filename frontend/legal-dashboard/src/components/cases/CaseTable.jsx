// import {
//   Eye,
//   Pencil,
//   Trash2
// } from "lucide-react";

// import { formatDate } from "../../utils/formatDate";
// import { formatCurrency } from "../../utils/formatCurrency";

// export default function CaseTable({
//   cases,
//   onView,
//   onEdit,
//   onDelete
// }) {
//   if (!cases.length) {
//     return (
//       <div className="empty-state">
//         <h3>No cases found</h3>
//         <p>Try changing your search or add a new case.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="table-wrapper">
//       <table className="data-table">
//         <thead>
//           <tr>
//             <th>Case Number</th>
//             <th>Case Details</th>
//             <th>Client</th>
//             <th>Court</th>
//             <th>Next Hearing</th>
//             <th>Fees</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {cases.map((item) => {
//             const id = item._id || item.id;

//             return (
//               <tr key={id}>
//                 <td>
//                   <strong>{item.caseNumber || "—"}</strong>
//                 </td>

//                 <td>
//                   <div className="table-primary-text">
//                     {item.title || "Untitled case"}
//                   </div>
//                   <small>{item.caseType || "—"}</small>
//                 </td>

//                 <td>
//                   <div>{item.clientName || item.petitioner || "—"}</div>
//                   <small>{item.clientMobile || ""}</small>
//                 </td>

//                 <td>{item.court || "—"}</td>

//                 <td>{formatDate(item.nextHearingDate)}</td>

//                 <td>
//                   <div>{formatCurrency(item.totalFees)}</div>
//                   <small>Paid: {formatCurrency(item.paidFees)}</small>
//                 </td>

//                 <td>
//                   <span
//                     className={`status-badge status-${String(
//                       item.status || "new"
//                     ).toLowerCase().replaceAll(" ", "-")}`}
//                   >
//                     {item.status || "New"}
//                   </span>
//                 </td>

//                 <td>
//                   <div className="table-actions">
//                     <button
//                       className="icon-btn"
//                       title="View"
//                       onClick={() => onView(item)}
//                     >
//                       <Eye size={17} />
//                     </button>

//                     <button
//                       className="icon-btn"
//                       title="Edit"
//                       onClick={() => onEdit(item)}
//                     >
//                       <Pencil size={17} />
//                     </button>

//                     <button
//                       className="icon-btn danger-icon"
//                       title="Delete"
//                       onClick={() => onDelete(item)}
//                     >
//                       <Trash2 size={17} />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }



import {
  Eye,
  Pencil,
  Trash2,
  Files,
  CalendarDays,
  Wallet,
  Scale,
} from "lucide-react";

import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CaseTable({
  cases = [],
  onView,
  onEdit,
  onDelete,
  onViewDocuments,
}) {
  if (!cases.length) {
    return (
      <div className="empty-state">
        <Scale size={38} />

        <h3>No cases found</h3>

        <p>
          No legal cases are available. Try changing your
          search or add a new case.
        </p>
      </div>
    );
  }

  const getStatusClass = (status) => {
    return String(status || "New")
      .toLowerCase()
      .replaceAll(" ", "-");
  };

  const getPaidAmount = (item) => {
    if (item.paidAmount !== undefined && item.paidAmount !== null) {
      return Number(item.paidAmount);
    }

    return (item.payments || []).reduce(
      (total, payment) =>
        total + Number(payment.amount || 0),
      0
    );
  };

  const getBalance = (item) => {
    if (item.balance !== undefined && item.balance !== null) {
      return Number(item.balance);
    }

    return Math.max(
      0,
      Number(item.totalFees || 0) - getPaidAmount(item)
    );
  };

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Case Number</th>
            <th>Case Details</th>
            <th>Client Details</th>
            <th>Court</th>
            <th>Next Hearing</th>
            <th>Fees Details</th>
            <th>Documents</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {cases.map((item) => {
            const id = item._id || item.id;

            const paidAmount = getPaidAmount(item);
            const balance = getBalance(item);

            return (
              <tr key={id}>
                {/* CASE NUMBER */}
                <td>
                  <div className="case-table-number">
                    <strong>
                      {item.caseNumber || "—"}
                    </strong>

                    <small>
                      {item.caseId || "No reference ID"}
                    </small>
                  </div>
                </td>

                {/* CASE DETAILS */}
                <td>
                  <div className="table-primary-text">
                    {item.caseType || "General Case"}
                  </div>

                  <small>
                    {item.advocateName || "Advocate not assigned"}
                  </small>
                </td>

                {/* CLIENT DETAILS */}
                <td>
                  <div className="table-primary-text">
                    {item.clientName || "—"}
                  </div>

                  <small>
                    {item.mobile || "No mobile number"}
                  </small>

                  {item.email && (
                    <small className="case-client-email">
                      {item.email}
                    </small>
                  )}
                </td>

                {/* COURT */}
                <td>
                  <div className="case-court-details">
                    <strong>
                      {item.courtName || "—"}
                    </strong>

                    <small>
                      {item.courtLocation || ""}
                    </small>

                    {item.judgeName && (
                      <small>
                        Judge: {item.judgeName}
                      </small>
                    )}
                  </div>
                </td>

                {/* NEXT HEARING */}
                <td>
                  <div className="case-hearing-date">
                    <CalendarDays size={15} />

                    <span>
                      {item.nextHearingDate
                        ? formatDate(item.nextHearingDate)
                        : "Not scheduled"}
                    </span>
                  </div>
                </td>

                {/* FEES DETAILS */}
                <td>
                  <div className="case-fees-details">
                    <div>
                      <Wallet size={14} />

                      <strong>
                        {formatCurrency(item.totalFees || 0)}
                      </strong>
                    </div>

                    <small>
                      Paid: {formatCurrency(paidAmount)}
                    </small>

                    <small>
                      Balance: {formatCurrency(balance)}
                    </small>
                  </div>
                </td>

                {/* CASE DOCUMENTS */}
                <td>
                  <button
                    type="button"
                    className="case-document-action"
                    title="View documents uploaded for this case"
                    onClick={() => onViewDocuments?.(item)}
                  >
                    <Files size={17} />
                    <span>Documents</span>
                  </button>
                </td>

                {/* STATUS */}
                <td>
                  <span
                    className={`status-badge status-${getStatusClass(
                      item.status
                    )}`}
                  >
                    {item.status || "New"}
                  </span>
                </td>

                {/* ACTIONS */}
                <td>
                  <div className="table-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="View case"
                      onClick={() => onView?.(item)}
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      type="button"
                      className="icon-btn"
                      title="Edit case"
                      onClick={() => onEdit?.(item)}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="icon-btn danger-icon"
                      title="Delete case"
                      onClick={() => onDelete?.(item)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
