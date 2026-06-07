const form = document.getElementById("bookingForm");

// Handle form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const bookingId = "BK" + Math.floor(Math.random() * 10000);

  // Collect booking data from the form
  const bookingData = {
    bookingId: bookingId,
    name: document.getElementById("name").value,
    room: document.getElementById("room").value,
    roomNumber: document.getElementById("roomNumber").value
  };

  // Send booking data to the backend
  const response = await fetch("http://localhost:5000/booking", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookingData)
  });

  const data = await response.json();

  // Display booking confirmation
  alert(
    "Booking Successful!\n\n" +
    "Booking ID: " + bookingData.bookingId + "\n" +
    "Guest Name: " + bookingData.name + "\n" +
    "Room Type: " + bookingData.room + "\n" +
    "Room Number: " + bookingData.roomNumber
  );
});