const form = document.getElementById("bookingForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
alert("Your room has been booked successfully!");
  const bookingData = {
    name: document.getElementById("name").value,
    room: document.getElementById("room").value
  };

  const response = await fetch("http://localhost:5000/booking", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookingData)
  });

  const data = await response.json();

  alert(data.message);
});