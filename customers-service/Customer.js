const mongoose = require("mongoose");

mongoose.model("Customer", {
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
});
