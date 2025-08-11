const express = require("express");
const { createTask, getTasks, updateTask, deleteTask } = require("../controllers/taskController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/createTask/", protect, createTask);
router.get("/getTasks/:projectId", protect, getTasks);
router.put("/updateTask/:id", protect, updateTask);
router.delete("/deleteTask/:id", protect, deleteTask);

module.exports = router;
