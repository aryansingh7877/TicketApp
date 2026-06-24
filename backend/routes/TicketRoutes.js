const express = require("express");
const router = express.Router();

const Ticket = require("../models/Ticket");



router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});



router.post("/", async (req, res) => {
  try {
    const newTicket = new Ticket({
      title: req.body.title,
      description: req.body.description,
      createdBy: req.body.createdBy,
      priority: req.body.priority,
    });

    const savedTicket = await newTicket.save();

    res.status(201).json(savedTicket);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});



router.put("/:id", async (req, res) => {
  try {
    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      { new: true }
    );

    res.json(updatedTicket);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});



router.delete("/:id", async (req, res) => {
  try {
    await Ticket.findByIdAndDelete(req.params.id);

    res.json({
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;