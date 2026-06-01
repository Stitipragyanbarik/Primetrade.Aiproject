const {
  body,
  validationResult
} = require("express-validator");

const taskValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title required")
];

const validateTask = (
  req,
  res,
  next
) => {
  const errors =
    validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array()
    });
  }

  next();
};

module.exports = {
  taskValidation,
  validateTask
};