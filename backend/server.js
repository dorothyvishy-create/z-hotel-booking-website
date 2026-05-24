const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
let bookings = [];

app.get("/", (req, res) => {
  res.send("Hotel Backend Running");
});

app.post("/booking", (req, res) => {
  const booking = req.body;

  bookings.push(booking);

  res.json({
    message: "Booking saved successfully",
    booking
  });
});

app.get("/bookings", (req, res) => {
  res.json(bookings);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});