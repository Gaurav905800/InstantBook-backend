require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { connectionMongoDb } = require("./connection");
const userRoute = require("./routes/user.routes");
const hotelRoute = require("./routes/hotel.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

app.use(morgan("dev"));

app.use("/api/auth", userRoute);
app.use("/api", hotelRoute);

const PORT = process.env.PORT;
const URL = process.env.MONGODB_URI;

connectionMongoDb(URL);

app.listen(PORT, () => {
  console.log(`the server started at ${PORT}`);
});
