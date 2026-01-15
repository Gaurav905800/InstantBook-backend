const joi = require("joi");

const registerValidation = (req, res, next) => {
  const schema = joi.object({
    username: joi.string().min(3).max(50).required(),
    phone: joi.string().min(10).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).max(12).required(),
    role: joi.string().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      error: error.details.map((err) => err.message),
    });
  }
  next();
};

const loginValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().min(6).max(12).required(),
    role: joi.string().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      error: error.details.map((err) => err.message),
    });
  }
  next();
};

module.exports = { registerValidation, loginValidation };
