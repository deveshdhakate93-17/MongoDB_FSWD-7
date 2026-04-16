import { useState, useEffect } from "react";
import "./index.css";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";

// ============================================================
//  API Base URL — points to our Express backend
// ============================================================
const API_URL = "http://localhost:5000/api/contacts";

function App() {
  // ---- STATE ----
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState("loading"); // loading | connected | error
  const [editingContact, setEditingContact] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  // ---- TOAST HELPER ----
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ---- FETCH ALL CONTACTS ----
  const fetchContacts = async (query = "") => {
    try {
      const url = query
        ? `${API_URL}/search?q=${encodeURIComponent(query)}`
        : API_URL;

      const response = await fetch(url);

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setContacts(data);
      setConnectionStatus("connected");
    } catch (error) {
      console.error("Fetch error:", error);
      setConnectionStatus("error");
    } finally {
      setLoading(false);
    }
  };

  // ---- ON MOUNT: Fetch contacts ----
  useEffect(() => {
    fetchContacts();
  }, []);

  // ---- SEARCH with debounce ----
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchContacts(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // ---- CREATE CONTACT ----
  const handleCreate = async (contactData) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
      }

      const newContact = await response.json();
      setContacts((prev) => [newContact, ...prev]);
      showToast("Contact created successfully! ✨");
      return true;
    } catch (error) {
      showToast(error.message, "error");
      return false;
    }
  };

  // ---- UPDATE CONTACT ----
  const handleUpdate = async (id, contactData) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
      }

      const updated = await response.json();
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? updated : c))
      );
      setEditingContact(null);
      showToast("Contact updated successfully! ✅");
      return true;
    } catch (error) {
      showToast(error.message, "error");
      return false;
    }
  };

  // ---- DELETE CONTACT ----
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete");

      setContacts((prev) => prev.filter((c) => c._id !== id));
      showToast("Contact deleted 🗑️", "info");
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  // ---- EDIT CONTACT ----
  const handleEdit = (contact) => {
    setEditingContact(contact);
    // Scroll to form on mobile
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <span className="header__icon">📇</span>
        <h1 className="header__title">Contact Manager</h1>
        <p className="header__subtitle">
          Full-Stack MERN App — MongoDB + Express + React + Node.js
        </p>
        <div className="header__stats">
          <div className="header__stat">
            👥 <span className="header__stat-count">{contacts.length}</span>{" "}
            {contacts.length === 1 ? "Contact" : "Contacts"}
          </div>
          <div className="header__stat">
            🗄️ MongoDB{" "}
            {connectionStatus === "connected"
              ? "Connected"
              : connectionStatus === "error"
              ? "Disconnected"
              : "Connecting..."}
          </div>
        </div>
      </header>

      {/* Connection Status */}
      <div className={`connection-status connection-status--${connectionStatus}`}>
        <span className="connection-status__dot"></span>
        {connectionStatus === "connected" && "Connected to MongoDB Atlas"}
        {connectionStatus === "error" &&
          "Cannot connect to server. Make sure the backend is running on port 5000 and your MONGO_URI is set."}
        {connectionStatus === "loading" && "Connecting to database..."}
      </div>

      {/* Main Layout */}
      <div className="layout">
        {/* Left Panel: Form */}
        <div className="panel panel--sticky">
          <h2 className="panel__title">
            <span className="panel__title-icon">
              {editingContact ? "✏️" : "➕"}
            </span>
            {editingContact ? "Edit Contact" : "Add New Contact"}
          </h2>
          <ContactForm
            onSubmit={
              editingContact
                ? (data) => handleUpdate(editingContact._id, data)
                : handleCreate
            }
            editingContact={editingContact}
            onCancel={handleCancelEdit}
          />
        </div>

        {/* Right Panel: Contacts List */}
        <div>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />

          {loading ? (
            <div className="spinner">
              <div className="spinner__circle"></div>
            </div>
          ) : (
            <ContactList
              contacts={contacts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      {/* Toast Notifications */}
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
