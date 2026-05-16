const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

// CREATE donation
router.post("/add", async (req, res) => {
  try {
    const donation = new Donation(req.body);
    await donation.save();
    res.json(donation);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET all donations
router.get("/", async (req, res) => {
  const donations = await Donation.find();
  res.json(donations);
});

module.exports = router;

// ACCEPT donation
// ACCEPT donation with volunteer name
router.put("/accept/:id", async (req, res) => {
  try {
    const updatedDonation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        status: "accepted",
        volunteer: req.body.volunteer,
      },
      { returnDocument: "after" }
    );

    res.json(updatedDonation);
  } catch (err) {
    res.status(500).json(err);
  }
});