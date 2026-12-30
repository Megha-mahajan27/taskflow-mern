const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const router = express.Router();
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

router.get("/", async (req, res, next) => {
  try {
    const { status, priority, q } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (q) filter.title = { $regex: q, $options: "i" };
    res.json(await Task.find(filter).sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "Invalid task ID" });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try { res.status(201).json(await Task.create(req.body)); }
  catch (err) { return err.name === "ValidationError" ? res.status(400).json({ error: err.message }) : next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "Invalid task ID" });
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) { return err.name === "ValidationError" ? res.status(400).json({ error: err.message }) : next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "Invalid task ID" });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task deleted", id: req.params.id });
  } catch (err) { next(err); }
});

module.exports = router;
