import { useState, useEffect } from "react";

function ContactForm({ onSubmit, editingContact, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Pre-fill form when editing
  useEffect(() => {
    if (editingContact) {
      setFormData({
        name: editingContact.name || "",
        email: editingContact.email || "",
        phone: editingContact.phone || "",
        company: editingContact.company || "",
        notes: editingContact.notes || "",
      });
    } else {
      setFormData({ name: "", email: "", phone: "", company: "", notes: "" });
    }
  }, [editingContact]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const success = await onSubmit(formData);

    if (success && !editingContact) {
      // Clear form only on successful create
      setFormData({ name: "", email: "", phone: "", company: "", notes: "" });
    }

    setSubmitting(false);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form__group">
        <label className="form__label" htmlFor="name">
          Full Name *
        </label>
        <input
          className="form__input"
          type="text"
          id="name"
          name="name"
          placeholder="e.g. John Doe"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form__row">
        <div className="form__group">
          <label className="form__label" htmlFor="email">
            Email *
          </label>
          <input
            className="form__input"
            type="email"
            id="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form__group">
          <label className="form__label" htmlFor="phone">
            Phone *
          </label>
          <input
            className="form__input"
            type="tel"
            id="phone"
            name="phone"
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form__group">
        <label className="form__label" htmlFor="company">
          Company
        </label>
        <input
          className="form__input"
          type="text"
          id="company"
          name="company"
          placeholder="e.g. Google"
          value={formData.company}
          onChange={handleChange}
        />
      </div>

      <div className="form__group">
        <label className="form__label" htmlFor="notes">
          Notes
        </label>
        <textarea
          className="form__textarea"
          id="notes"
          name="notes"
          placeholder="Any additional notes..."
          value={formData.notes}
          onChange={handleChange}
          rows={3}
        />
      </div>

      <div className="form__actions">
        <button
          className="btn btn--primary btn--full"
          type="submit"
          disabled={submitting}
        >
          {submitting
            ? "Saving..."
            : editingContact
            ? "💾 Update Contact"
            : "➕ Add Contact"}
        </button>
        {editingContact && (
          <button
            className="btn btn--secondary"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
