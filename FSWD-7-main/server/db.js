// ============================================================
//  db.js — MongoDB Connection via Mongoose
// ============================================================
//  This file handles connecting to MongoDB using Mongoose ODM.
//  Mongoose provides schema-based modeling for MongoDB documents.
// ============================================================

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise.
    // We pass the MONGO_URI from our .env file.
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error("");
    console.error("💡 TROUBLESHOOTING:");
    console.error("   1. Did you replace the MONGO_URI in server/.env with your real connection string?");
    console.error("   2. Did you whitelist your IP in MongoDB Atlas? (Network Access → Add Current IP)");
    console.error("   3. Is your username/password correct in the connection string?");
    console.error("");
    process.exit(1); // Exit with failure code
  }
};

module.exports = connectDB;
