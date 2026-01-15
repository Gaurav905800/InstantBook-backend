const express = require("express");
const {
  postHotel,
  addRoom,
  getHotel,
  getHotelById,
  getRoombyId,
  getAllHotelsOfAdmin,
} = require("../controllers/hotel.controller");
const createHotelValidation = require("../middlewares/validation/hotel.validation");
const { verifyToken } = require("../middlewares/verifyToken");
const roomValidation = require("../middlewares/validation/room.validation");
const router = express.Router();

router.post("/hotel", createHotelValidation, verifyToken, postHotel);

router.post("/hotel/:hotelId/rooms", addRoom);

router.get("/hotel", getHotel);

router.get("/hotel/:id", getHotelById);

router.get("/hotels/admin/:adminId", getAllHotelsOfAdmin);

router.get("/hotel/:hotelId/rooms/:roomId", getRoombyId);
module.exports = router;
