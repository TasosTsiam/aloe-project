require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const products = require("./products");
const reviews = require("./reviews");
const Review = require("./models/Review")

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.log("MongoDB connection failed:", error.message));
const PORT = 5000;

const createReview = (req, res) => {
    const { firstName, lastName, productSlug, rating, text } = req.body;

    const newReview = {
        id: reviews.length + 1,
        firstName,
        lastName,
        city: "Thessaloniki, Greece",
        productSlug,
        rating,
        text,
        likes: 0
    };

    reviews.push(newReview);
    res.status(201).json(newReview);
};

const getProducts = (req, res) => {
    res.json(products);
};

const getReviews = (req, res) => {
    res.json(reviews);
}

const handleHome = (req, res) => {
    res.send("Hello from the Aloe server!");
};

const handleAbout = (req, res) => {
    res.send("The Aloe Project, made in Thessaloniki");
};

const handleListen = () => {
    console.log(`Server running on http://localhost:${PORT}`);
};

app.get("/products", getProducts);
app.post("/reviews", createReview);
app.get("/reviews", getReviews);
app.get("/", handleHome);
app.get("/about", handleAbout);
app.listen(PORT, handleListen);