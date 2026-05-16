
const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  foodName: String,
  quantity: Number,
  location: String,

  priority: String,

  status: {
    type: String,
    default: "available",
  },

  volunteer: {
    type: String,
    default: "Not Assigned",
  },
});

module.exports = mongoose.model("Donation", donationSchema);