require('dotenv').config();
const cors = require("cors");
const express = require('express');
const TrackerModel = require("./models/Expense.model");

const app = express();
app.use(express.json());
app.use(cors());


app.post("/transaction", async (req, res) => {
    try {
        const { title, amount, type } = req.body;

        if (!title || !amount || !type) {
            return res.status(400).json({ message: "Please provide title, amount, and type!" });
        }

        const transaction = await TrackerModel.create({ title, amount, type })

        return res.status(201).json({
            message: "Transaction made successfully"
        })
    } catch (err) {
        return res.status(500).json({ error: err.message })
    }
})

app.get("/transaction", async (req, res) => {
    try {
        const transactions = await TrackerModel.find()

        return res.status(200).json({
            message: "Fetched successfully",
            transactions
        })

    } catch (err) {
        return res.status(500).json({ error: err.message })

    }
})

app.delete("/transaction/:id", async (req, res) => {
    try {
        const id = req.params.id;

        await TrackerModel.findOneAndDelete(id);

        return res.status(200).json({
            message: "Deleted Successfully"
        })
    } catch (err) {
        return res.status(500).json({ error: err.error })
    }
})

app.patch("/transaction/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { title, amount, type } = req.body;

        const updatedData = await TrackerModel.findByIdAndUpdate(id,
            { title, amount, type }, // same as { title : title , amount : amount , type : type } ;
            { returnDocument: "after" } 
        )

        if (!updatedData) {
            return res.status(404).json({ message: "Transaction not found!" });
        }

        return res.status(200).json({
            message: "Transaction Updated succesfully",
            updatedData
        })
    } catch (err) {
        return res.status(500).json({ error: err.error });
    }
})

module.exports = app;