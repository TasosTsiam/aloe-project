require("dotenv").config();
const mongoose = require("mongoose");
const Review = require("./models/Review");
const reviews = require("./reviews");


const seedReviews = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    await Review.insertMany(reviews);
    console.log("Reviews seeded!");


    await mongoose.disconnect();
};

seedReviews().catch((error) => console.log("Seeding failed.", error.message));
