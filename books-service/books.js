const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

app.use(bodyParser.json());
const cors = require("cors");
app.use(cors({ origin: "*", methods: "GET,POST,PUT,DELETE,OPTIONS", allowedHeaders: "*" }));

require("./Book");
const Book = mongoose.model("Book");

// Replace with your actual MongoDB URI
const uri = "mongodb+srv://motichihssan_db_user:NE6FCgatqpeYhYxb@cluster0.ar9auvp.mongodb.net/books?appName=Cluster0";

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) return;
    try {
        await mongoose.connect(uri);
        console.log("Connected to MongoDB !!!");
    } catch (err) {
        console.error("Failed to connect to MongoDB", err);
    }
};

app.use(async (req, res, next) => {
    await connectDB();
    next();
});

app.get("/", (req, res) => {
    res.send("Welcome to books service !!!");
});

app.post("/book", async (req, res) => {
    try {
        const newBook = new Book({
            title: req.body.title,
            author: req.body.author,
            numberPages: req.body.numberPages,
            publisher: req.body.publisher
        });
        await newBook.save();
        res.send("a new book added !!!");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get("/books/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (book) {
            res.json(book);
        } else {
            res.status(404).send("Book not found");
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.delete("/books/:id", async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.send("Book deleted successfully");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

const PORT = process.env.PORT || 4545;
app.listen(PORT, () => {
    console.log(`Up and running! -- This is our books service on port ${PORT}`);
});

module.exports = app;
