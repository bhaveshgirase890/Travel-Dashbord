// Flight Search Function
function searchFlight() {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const travelClass = document.getElementById("class").value;
  const date = document.getElementById("tdate").value;
  const output = document.getElementById("output-box");

  if (from === "" || to === "" || date === "") {
    output.innerHTML = "Enter all details!";
    return;
  }

  // ✅ Prevent past date selection (extra validation)
  let today = new Date().toISOString().split("T")[0];
  if (date < today) {
    output.innerHTML = "❌ You cannot select a past date!";
    return;
  }

  // ✔️ Simple distance calculation
  let distance = Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) * 100;

  // ✔️ Price calculation based on class
  let ratePerKm;

  if (travelClass === "Economy") {
    ratePerKm = 8;
  } else if (travelClass === "Business") {
    ratePerKm = 15;
  } else if (travelClass === "First") {
    ratePerKm = 25;
  }

  let price = distance * ratePerKm;

  output.innerHTML =
    `✈️ Flight from ${from} to ${to} <br>
     📅 Date: ${date} <br>
     🛣️ Distance: ${distance} km <br>
     💺 Class: ${travelClass} <br>
     💰 Price: ₹${price}`;
}


// Page Load Events
window.onload = function () {
  let hour = new Date().getHours();
  let msg = "Welcome";

  if (hour < 12) msg = "Good Morning";
  else if (hour < 18) msg = "Good Afternoon";
  else msg = "Good Evening";

  document.querySelector("h1").innerHTML = "✈️ " + msg;

  // ✅ Calendar restriction (disable past dates)
  let today = new Date().toISOString().split("T")[0];
  let dateInput = document.getElementById("tdate");

  dateInput.min = today;     // disable past dates
  dateInput.value = today;   // default = today
};


// Counter Animation
let count = 0;
let interval = setInterval(() => {
  document.getElementById("trips-count").innerText = count;
  count++;

  if (count > 12) clearInterval(interval);
}, 100);