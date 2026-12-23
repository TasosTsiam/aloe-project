require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const products = require("./products");
const Review = require("./models/Review")

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.log("MongoDB connection failed:", error.message));
const PORT = 5000;

const createReview = async (req, res) => {
    const { firstName, lastName, productSlug, rating, text } = req.body;

    const newReview = await Review.create({ firstName, lastName, productSlug, rating, text });

    res.status(201).json(newReview);
};

const getProducts = (req, res) => {
    res.json(products);
};

const getReviews = async (req, res) => {
    const allReviews = await Review.find();
    res.json(allReviews);
};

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