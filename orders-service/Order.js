const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

mongoose.model("Order", {
    CustomerID: {
        type: ObjectId,
        required: true
    },
    BookID: {
        type: ObjectId,
        required: true
    },
    initialDate: {
        type: Date,
        required: true
    },
    deliveryDate: {
        type: Date,
        required: true
    }
});
