import ContactCard from "./ContactCard";

function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="empty">
        <span className="empty__icon">📭</span>
        <h3 className="empty__title">No contacts yet</h3>
        <p className="empty__text">
          Add your first contact using the form on the left!
        </p>
      </div>
    );
  }

  return (
    <div className="contacts">
      {contacts.map((contact) => (
        <ContactCard
          key={contact._id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ContactList;
