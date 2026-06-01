const express = require("express");

const router = express.Router();

const auth = require(
  "../middleware/authMiddleware"
);

const role = require(
  "../middleware/roleMiddleware"
);

const {
  taskValidation,
  validateTask,
} = require("../validators/taskValidator");

const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

router.get("/", auth, getTasks);

router.get("/:id", auth, getTask);

router.post(
  "/",
  auth,
  taskValidation,
  validateTask,
  createTask
);

router.put("/:id", auth, updateTask);

router.delete(
  "/:id",
  auth,
  role("admin"),
  deleteTask
);

module.exports = router;