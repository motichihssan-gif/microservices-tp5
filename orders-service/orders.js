const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const axios = require("axios");
const { ObjectId } = mongoose.Types;

app.use(bodyParser.json());
const cors = require("cors");
app.use(cors({ origin: "*", methods: "GET,POST,PUT,DELETE,OPTIONS", allowedHeaders: "*" }));

require("./Order");
const Order = mongoose.model("Order");

// Replace with your actual MongoDB URI
const uri = "mongodb+srv://motichihssan_db_user:NE6FCgatqpeYhYxb@cluster0.ar9auvp.mongodb.net/orders?appName=Cluster0";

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
    res.send("Welcome to orders service !!!");
});

app.post("/order", async (req, res) => {
    try {
        const newOrder = new Order({
            CustomerID: new ObjectId(req.body.CustomerID),
            BookID: new ObjectId(req.body.BookID),
            initialDate: req.body.initialDate,
            deliveryDate: req.body.deliveryDate
        });
        await newOrder.save();
        res.send({ message: "a new order added !!!" });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get("/orders", async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

const CUSTOMERS_API_URL = process.env.CUSTOMERS_API_URL || "http://localhost:5555";
const BOOKS_API_URL = process.env.BOOKS_API_URL || "http://localhost:4545";

app.get("/order/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            let customerName = "Unknown";
            let bookTitle = "Unknown";
            
            try {
                // Call Customers Service
                const customerResponse = await axios.get(`${CUSTOMERS_API_URL}/customers/${order.CustomerID}`);
                // customerResponse.data shape is { customer: { ... } } based on our customers.js
                customerName = customerResponse.data.customer.name;
            } catch (err) {
                console.error("Error fetching customer:", err.message);
            }
            
            try {
                // Call Books Service
                const bookResponse = await axios.get(`${BOOKS_API_URL}/books/${order.BookID}`);
                // bookResponse.data is the book object
                bookTitle = bookResponse.data.title;
            } catch (err) {
                console.error("Error fetching book:", err.message);
            }

            res.json({
                order: {
                    customerName: customerName,
                    bookTitle: bookTitle,
                    initialDate: order.initialDate.toISOString().split('T')[0],
                    deliveryDate: order.deliveryDate.toISOString().split('T')[0]
                }
            });
        } else {
            res.status(404).send("Order not found");
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
});

const PORT = process.env.PORT || 6666;
app.listen(PORT, () => {
    console.log(`Up and running! -- This is our orders service on port ${PORT}`);
});

module.exports = app;
