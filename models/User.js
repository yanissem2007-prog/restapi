const mongoose = require("mongoose");

// Schema describing a single user document
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  age: {
    type: Number,
  },
});

module.exports = mongoose.model("User", userSchema);
