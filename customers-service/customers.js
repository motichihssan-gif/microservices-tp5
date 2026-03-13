const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const cors = require("cors");
app.use(cors({ origin: "*", methods: "GET,POST,PUT,DELETE,OPTIONS", allowedHeaders: "*" }));

require("./Customer");
const Customer = mongoose.model("Customer");

// Replace with your actual MongoDB URI
const uri = "mongodb+srv://motichihssan_db_user:NE6FCgatqpeYhYxb@cluster0.ar9auvp.mongodb.net/customers?appName=Cluster0";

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
    res.send("Welcome to customers service !!!");
});

app.post("/customer", async (req, res) => {
    try {
        const newCustomer = new Customer({
            name: req.body.name,
            email: req.body.email
        });
        await newCustomer.save();
        res.send({ message: "a new customer added !!!" });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get("/customers", async (req, res) => {
    try {
        const customers = await Customer.find();
        res.json({ customers });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get("/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (customer) {
            res.json({ customer });
        } else {
            res.status(404).send("Customer not found");
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.delete("/customers/:id", async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.send("Customer deleted successfully");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

const PORT = process.env.PORT || 5555;
app.listen(PORT, () => {
    console.log(`Up and running! -- This is our customers service on port ${PORT}`);
});

module.exports = app;
