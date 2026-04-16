// ============================================================
//  Contact Model — Mongoose Schema
// ============================================================
//  A Mongoose schema defines the STRUCTURE of documents in a
//  MongoDB collection. Think of it like a blueprint.
//
//  Schema → Model → Documents
//  (blueprint)  (class)  (instances / rows)
// ============================================================

const mongoose = require("mongoose");

// 1. DEFINE THE SCHEMA
//    Each field has a type and optional validation rules.
const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],  // Custom error message
      trim: true,                             // Removes whitespace
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,                        // Stores as lowercase
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true,
    },
    company: {
      type: String,
      trim: true,
      default: "",                            // Optional with default
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    // 2. SCHEMA OPTIONS
    timestamps: true,
    // Automatically adds `createdAt` and `updatedAt` fields
    // MongoDB handles these timestamps for you!
  }
);

// 3. CREATE THE MODEL
//    mongoose.model("Contact", schema) creates a model.
//    Mongoose will create/use a collection called "contacts" (lowercase + plural).
const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;
