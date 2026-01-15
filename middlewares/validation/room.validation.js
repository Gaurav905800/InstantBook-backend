const joi = require("joi");

const roomValidation = (req, res, next) => {
  const schema = joi.object({
    name: joi
      .string()
      .valid("standard", "deluxe", "super deluxe", "suite", "family room")
      .default("standard")
      .required(),
    price: joi.number().required(),
    maxGuests: joi.number().required(),
    bedType: joi
      .string()
      .valid("king", "queen", "twin", "double", "single")
      .default("single")
      .required(),
    images: joi.array().items(joi.string().uri()).default([]),
    amenities: joi
      .array()
      .items(
        joi
          .string()
          .valid(
            "wifi",
            "tv",
            "balcony",
            "minibar",
            "bathtub",
            "air_conditioner",
            "coffee_maker"
          )
      )
      .default([]),
  });

  const { error, value } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      message: "Validation error",
      details: error.details,
    });
  }

  req.body = value;
  next();
};

module.exports = roomValidation;
