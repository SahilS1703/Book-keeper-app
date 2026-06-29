const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author : String,
    price  : Number
});

module.exports = mongoose.model("book",BookSchema);