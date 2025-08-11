const express = require("express");
const { createProject, getProjects, updateProject, deleteProject } = require("../controllers/projectController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/createProject/", protect, createProject);
router.get("/getProjects/", protect, getProjects);
router.put("/updateProject/:id", protect, updateProject);
router.delete("/deleteProject/:id", protect, deleteProject);

module.exports = router;
