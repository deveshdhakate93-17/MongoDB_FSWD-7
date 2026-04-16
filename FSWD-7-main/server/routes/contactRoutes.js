// ============================================================
//  Contact Routes — RESTful API Endpoints
// ============================================================
//  REST API pattern:
//
//  GET    /api/contacts          → Get ALL contacts
//  GET    /api/contacts/search   → Search contacts by query
//  GET    /api/contacts/:id      → Get ONE contact by ID
//  POST   /api/contacts          → CREATE a new contact
//  PUT    /api/contacts/:id      → UPDATE a contact by ID
//  DELETE /api/contacts/:id      → DELETE a contact by ID
// ============================================================

const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// ----- GET ALL CONTACTS -----
// Mongoose method: Model.find()
// Returns an array of all documents in the collection.
router.get("/", async (req, res) => {
  try {
    // .sort({ createdAt: -1 }) = newest first
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ----- SEARCH CONTACTS -----
// Mongoose method: Model.find() with regex filter
// Must be ABOVE /:id route to avoid conflicts!
router.get("/search", async (req, res) => {
  try {
    const { q } = req.query; // e.g., /api/contacts/search?q=john

    if (!q) {
      return res.status(400).json({ message: "Search query (q) is required" });
    }

    // $regex performs a text search, $options: "i" = case-insensitive
    // $or searches across multiple fields
    const contacts = await Contact.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
        { company: { $regex: q, $options: "i" } },
        { phone: { $regex: q, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ----- GET ONE CONTACT BY ID -----
// Mongoose method: Model.findById(id)
router.get("/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ----- CREATE A NEW CONTACT -----
// Mongoose method: Model.create(data) or new Model(data).save()
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, company, notes } = req.body;

    // Create a new document in MongoDB
    const newContact = await Contact.create({
      name,
      email,
      phone,
      company,
      notes,
    });

    res.status(201).json(newContact);
  } catch (error) {
    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ----- UPDATE A CONTACT -----
// Mongoose method: Model.findByIdAndUpdate(id, data, options)
router.put("/:id", async (req, res) => {
  try {
    const { name, email, phone, company, notes } = req.body;

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, company, notes },
      {
        new: true,           // Return the UPDATED document (not the old one)
        runValidators: true, // Run schema validations on update too
      }
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json(updatedContact);
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ----- DELETE A CONTACT -----
// Mongoose method: Model.findByIdAndDelete(id)
router.delete("/:id", async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    if (!deletedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json({ message: "Contact deleted successfully", contact: deletedContact });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
