const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  image: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
  tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag", required: true }],
});

module.exports = mongoose.model("Post", PostSchema);
