import Modal from "./Modal";

export default function ConfirmDialog({
  title = "Confirm action",
  message,
  onCancel,
  onConfirm
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <div className="confirm-content">
        <p>{message}</p>

        <div className="form-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>

          <button className="btn btn-danger" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </Modal>
  );
}