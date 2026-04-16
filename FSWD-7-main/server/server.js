// ============================================================
//  server.js — Express Application Entry Point
// ============================================================
//  This is where everything comes together:
//  1. Load environment variables
//  2. Create Express app
//  3. Set up middleware (CORS, JSON parsing)
//  4. Connect to MongoDB
//  5. Mount API routes
//  6. Start listening
// ============================================================

// 1. LOAD ENVIRONMENT VARIABLES from .env file
//    dotenv reads server/.env and puts values into process.env
const dotenv = require("dotenv");
dotenv.config();

// 2. IMPORT DEPENDENCIES
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const contactRoutes = require("./routes/contactRoutes");

// 3. CREATE EXPRESS APP
const app = express();
const PORT = process.env.PORT || 5000;

// 4. MIDDLEWARE
//    Middleware = functions that run BEFORE your route handlers

//    cors() — Allows the frontend (port 5173) to talk to backend (port 5000)
//    Without this, browsers block cross-origin requests.
app.use(cors());

//    express.json() — Parses incoming JSON request bodies
//    Without this, req.body would be undefined.
app.use(express.json());

// 5. MOUNT ROUTES
//    All routes in contactRoutes will be prefixed with /api/contacts
app.use("/api/contacts", contactRoutes);

// 6. ROOT ROUTE — for quick health check
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Contact Manager API is running!",
    endpoints: {
      getAllContacts: "GET    /api/contacts",
      searchContacts: "GET    /api/contacts/search?q=query",
      getOneContact: "GET    /api/contacts/:id",
      createContact: "POST   /api/contacts",
      updateContact: "PUT    /api/contacts/:id",
      deleteContact: "DELETE /api/contacts/:id",
    },
  });
});

// 7. CONNECT TO MONGODB AND START SERVER
//    We connect to the database FIRST, then start listening.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("");
    console.log("=".repeat(50));
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api/contacts`);
    console.log("=".repeat(50));
    console.log("");
  });
});
