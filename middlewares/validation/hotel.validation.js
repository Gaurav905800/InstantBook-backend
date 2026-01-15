const joi = require("joi");

const createHotelValidation = (req, res, next) => {
  const schema = joi.object({
    name: joi.string().trim().lowercase().required(),
    description: joi.string().trim(),
    facilities: joi
      .array()
      .items(
        joi
          .string()
          .valid(
            "wifi",
            "parking",
            "food",
            "restaurant",
            "swimming_pool",
            "sea face",
            "gym",
            "spa",
            "air_conditioner",
            "bar",
            "pets_allowed",
            "room_service",
            "laundry"
          )
      )
      .default([]),

    address: joi.string().trim().required(),
    city: joi.string().trim().required(),
    country: joi.string().trim().required(),
    rating: joi.number().min(0).max(5).default(0).optional(),
    location: joi
      .object({
        lat: joi.number().required(),
        lng: joi.number().required(),
      })
      .required(),
    images: joi.array().items(joi.string().uri()).default([]),
    ownerId: joi.string().pattern(/^[0-9a-fA-F]{24}$/),
    // .required(),
    isFeatured: joi.boolean().default(false),
  });

  const { error, value } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res
      .status(400)
      .json({ message: "Validation error", details: error.details });
  }

  req.body = value;
  next();
};

module.exports = createHotelValidation;
