const router = require("express").Router();

const Task = require("../models/Task");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// GET TASKS
router.get("/", authMiddleware, async (req, res) => {

  try {

    let tasks;

    if(req.user.role === "admin"){

      tasks = await Task.find()
        .populate("assignedTo", "name email")
        .populate("project", "title");

    } else {

      tasks = await Task.find({
        assignedTo: req.user.id
      })
      .populate("assignedTo", "name email")
      .populate("project", "title");

    }

    res.json(tasks);

  } catch(error){

    res.status(500).json(error);

  }

});


// CREATE TASK
router.post(
  "/",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      const task = await Task.create(req.body);

      res.status(201).json(task);

    } catch(error){

      res.status(500).json(error);

    }

});


// UPDATE TASK STATUS
router.put("/:id", authMiddleware, async (req, res) => {

  try {

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);

  } catch(error){

    res.status(500).json(error);

  }

});


// DELETE TASK
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      await Task.findByIdAndDelete(req.params.id);

      res.json({
        message: "Task deleted"
      });

    } catch(error){

      res.status(500).json(error);

    }

});

module.exports = router;