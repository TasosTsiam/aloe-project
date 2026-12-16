const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, default: "" },
    city: { type: String, default: "Thessaloniki, Greece" },
    productSlug: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true },
    likes: { type: Number, default: 0 }
});

module.exports = mongoose.model("Review", reviewSchema);