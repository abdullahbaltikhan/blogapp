// models/Profile.js
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  bio: String,
  image: String,
  // 👇 Reference back to User
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User"}

});

module.exports = mongoose.model("Profile", profileSchema);
