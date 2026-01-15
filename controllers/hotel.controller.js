const Hotel = require("../models/hotel.model");

exports.postHotel = async (req, res) => {
  try {
    const hotel = await Hotel.create(req.body);
    res.status(201).json({
      message: "Hotel created successfully",
      hotel,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to create hotel",
      error: error.message,
    });
  }
};

exports.addRoom = async (req, res) => {
  try {
    const hotelId = req.params.hotelId;
    const hotel = await Hotel.findById(hotelId);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    hotel.rooms.push(req.body);
    await hotel.save();

    const newRoom = hotel.rooms[hotel.rooms.length - 1];

    res.status(201).json({
      message: "Room added successfully",
      room: newRoom,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getRoombyId = async (req, res) => {
  try {
    const hotelId = req.params.hotelId;
    const roomId = req.params.roomId;

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const room = hotel.rooms.id(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.status(200).json({ message: "Room found Successfully", room });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch room",
      error: error.message,
    });
  }
};

exports.getHotel = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.status(200).json({ message: "Hotels found successfully", hotels });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

exports.getAllHotelsOfAdmin = async (req, res) => {
  try {
    const hotels = await Hotel.find({ adminId: req.params.adminId });
    res.status(200).json({ message: "Hotels found successfully", hotels });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

exports.getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.status(200).json({
      message: "Hotel found successfully",
      hotel,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch hotel",
      error: error.message,
    });
  }
};
