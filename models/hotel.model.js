const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      lowercase: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    facilities: {
      type: [String],
      enum: [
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
        "laundry",
      ],
      default: [],
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
      index: true,
    },
    country: {
      type: String,
      required: true,
    },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    rooms: [
      {
        name: {
          type: String,
          enum: ["standard", "deluxe", "super deluxe", "suite", "family room"],
          default: "standard",
          required: true,
        },

        description: String,

        price: { type: Number, required: true },

        maxGuests: { type: Number, required: true },

        baseGuests: { type: Number, default: 2 },

        bedType: {
          type: String,
          enum: ["king", "queen", "twin", "double", "single"],
          required: true,
        },

        size: Number,

        viewType: {
          type: String,
          enum: ["city", "sea", "garden", "mountain"],
        },

        images: { type: [String], default: [] },

        amenities: {
          type: [String],
          enum: [
            "wifi",
            "tv",
            "balcony",
            "minibar",
            "bathtub",
            "air_conditioner",
            "coffee_maker",
          ],
          default: [],
        },

        availableRooms: {
          type: Number,
          required: true,
        },

        isAvailable: {
          type: Boolean,
          default: true,
        },

        rating: {
          type: Number,
          min: 1,
          max: 5,
          default: 4.5,
        },
      },
    ],

    owerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      // required: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hotel", hotelSchema);
