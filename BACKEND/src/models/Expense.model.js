const mongoose = require("mongoose");

const TrackerSchema = new mongoose.Schema({
    title: String,
    amount: Number,
    type: String,
    createdAt: {
        type: Date,
        default: Date.now // 💡 Isse date apne aap store ho jayegi, manually bhejni nahi padegi!
    }
})

const TrackerModel = mongoose.model("Tracker", TrackerSchema);

module.exports = TrackerModel;