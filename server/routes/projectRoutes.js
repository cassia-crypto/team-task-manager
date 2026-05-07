const router = require("express").Router();

const Project = require("../models/Project");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// GET PROJECTS
router.get("/", authMiddleware, async (req, res) => {

  const projects = await Project.find();

  res.json(projects);

});


// CREATE PROJECT
router.post(
  "/",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      const project = await Project.create({
        ...req.body,
        createdBy: req.user.id
      });

      res.status(201).json(project);

    } catch(error){

      res.status(500).json(error);

    }

});

module.exports = router;