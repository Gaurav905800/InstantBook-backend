const mongoose = require("mongoose");

const connectionMongoDb = async (url) => {
  return mongoose
    .connect(url)
    .then(() => {
      console.log("mongoDb connected");
    })
    .catch((e) => {
      console.log("MongoDB connection error:", e.message);
      throw e;
    });
};

module.exports = { connectionMongoDb };
