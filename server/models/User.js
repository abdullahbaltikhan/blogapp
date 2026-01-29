const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {type:String, enum: ['user', 'admin'], default: 'user'},
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }],
  profile: { type: mongoose.Schema.Types.ObjectId, ref: "Profile" },
  friends: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User" } // Connected friends
  ],
  sentRequests: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User" } // Friend requests sent
  ],
  receivedRequests: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User" } // Friend requests received
  ]

});

module.exports = mongoose.model("User", UserSchema);
