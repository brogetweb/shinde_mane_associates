import { useState } from "react";
import Modal from "../common/Modal";
import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";
import caseService from "../../services/caseService";

export default function CaseDetails({ item, onClose, onUpdated }) {
  const [hearingDate, setHearingDate] = useState("");
  const [hearingNotes, setHearingNotes] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const id = item._id || item.id;

  const addHearing = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      await caseService.addHearing(id, {
        date: hearingDate,
        notes: hearingNotes
      });

      setHearingDate("");
      setHearingNotes("");
      await onUpdated?.();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add hearing.");
    } finally {
      setSaving(false);
    }
  };

  const addPayment = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      await caseService.addPayment(id, {
        amount: Number(paymentAmount),
        mode: paymentMode,
        notes
      });

      setPaymentAmount("");
      setNotes("");
      await onUpdated?.();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add payment.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={item.caseNumber || "Case Details"}
      subtitle={item.title}
      onClose={onClose}
      wide
    >
      <div className="case-details">
        {error && <div className="alert alert-error">{error}</div>}

        <div className="details-grid">
          <div className="detail-item">
            <span>Case Type</span>
            <strong>{item.caseType || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Status</span>
            <strong>{item.status || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Court</span>
            <strong>{item.court || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Judge</span>
            <strong>{item.judge || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Petitioner</span>
            <strong>{item.petitioner || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Respondent</span>
            <strong>{item.respondent || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Client</span>
            <strong>{item.clientName || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Mobile</span>
            <strong>{item.clientMobile || "—"}</strong>
          </div>

          <div className="detail-item">
            <span>Filing Date</span>
            <strong>{formatDate(item.filingDate)}</strong>
          </div>

          <div className="detail-item">
            <span>Next Hearing</span>
            <strong>{formatDate(item.nextHearingDate)}</strong>
          </div>

          <div className="detail-item">
            <span>Total Fees</span>
            <strong>{formatCurrency(item.totalFees)}</strong>
          </div>

          <div className="detail-item">
            <span>Paid Fees</span>
            <strong>{formatCurrency(item.paidFees)}</strong>
          </div>
        </div>

        {item.description && (
          <div className="description-block">
            <h4>Case Description</h4>
            <p>{item.description}</p>
          </div>
        )}

        <div className="details-form-grid">
          <form className="mini-form" onSubmit={addHearing}>
            <h3>Add Hearing</h3>

            <label className="form-field">
              Hearing Date
              <input
                type="date"
                value={hearingDate}
                onChange={(e) => setHearingDate(e.target.value)}
                required
              />
            </label>

            <label className="form-field">
              Notes
              <textarea
                rows="2"
                value={hearingNotes}
                onChange={(e) => setHearingNotes(e.target.value)}
                placeholder="Hearing notes"
              />
            </label>

            <button className="btn btn-primary" disabled={saving}>
              Add Hearing
            </button>
          </form>

          <form className="mini-form" onSubmit={addPayment}>
            <h3>Record Payment</h3>

            <label className="form-field">
              Amount (₹)
              <input
                type="number"
                min="1"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                required
              />
            </label>

            <label className="form-field">
              Payment Mode
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
              >
                <option>Cash</option>
                <option>UPI</option>
                <option>Bank Transfer</option>
                <option>Cheque</option>
                <option>Other</option>
              </select>
            </label>

            <label className="form-field">
              Notes
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes"
              />
            </label>

            <button className="btn btn-primary" disabled={saving}>
              Record Payment
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}