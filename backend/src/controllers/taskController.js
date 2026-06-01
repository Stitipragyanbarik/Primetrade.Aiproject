const Task = require("../models/Task");

exports.createTask = async (
  req,
  res
) => {
  try {
    const task =
      await Task.create({
        title: req.body.title,
        description:
          req.body.description,
        createdBy:
          req.user.id,
      });

    res.status(201).json({
      success: true,
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getTasks = async (
  req,
  res
) => {
  try {
    const tasks =
      await Task.find({
        createdBy:
          req.user.id,
      });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getTask = async (
  req,
  res
) => {
  try {
    const task =
      await Task.findOne({
        _id: req.params.id,
        createdBy:
          req.user.id,
      });

    if (!task) {
      return res.status(404).json({
        success: false,
        message:
          "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateTask = async (
  req,
  res
) => {
  try {
    const task =
      await Task.findOneAndUpdate(
        {
          _id:
            req.params.id,
          createdBy:
            req.user.id,
        },
        req.body,
        {
          new: true,
        }
      );

    if (!task) {
      return res.status(404).json({
        success: false,
        message:
          "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteTask = async (
  req,
  res
) => {
  try {
    const task =
      await Task.findByIdAndDelete(
        req.params.id
      );

    if (!task) {
      return res.status(404).json({
        success: false,
        message:
          "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};