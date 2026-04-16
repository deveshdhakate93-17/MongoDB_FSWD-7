import { useState } from "react";

function ContactCard({ contact, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  const handleDelete = () => {
    if (confirming) {
      onDelete(contact._id);
      setConfirming(false);
    } else {
      setConfirming(true);
      // Auto-reset after 3 seconds
      setTimeout(() => setConfirming(false), 3000);
    }
  };

  return (
    <div className="contact-card">
      <div className="contact-card__header">
        <div className="contact-card__info">
          <h3 className="contact-card__name">{contact.name}</h3>
          {contact.company && (
            <span className="contact-card__company">{contact.company}</span>
          )}
        </div>
        <div className="contact-card__actions">
          <button
            className="btn btn--secondary btn--icon"
            onClick={() => onEdit(contact)}
            title="Edit contact"
          >
            ✏️
          </button>
          <button
            className={`btn btn--icon ${
              confirming ? "btn--danger" : "btn--secondary"
            }`}
            onClick={handleDelete}
            title={confirming ? "Click again to confirm" : "Delete contact"}
          >
            {confirming ? "❌" : "🗑️"}
          </button>
        </div>
      </div>

      <div className="contact-card__details">
        <span className="contact-card__detail">
          <span className="contact-card__detail-icon">📧</span>
          {contact.email}
        </span>
        <span className="contact-card__detail">
          <span className="contact-card__detail-icon">📱</span>
          {contact.phone}
        </span>
      </div>

      {contact.notes && (
        <p className="contact-card__notes">💬 {contact.notes}</p>
      )}
    </div>
  );
}

export default ContactCard;
