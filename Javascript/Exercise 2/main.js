// Event details
const eventName = "Music Festival";
const eventDate = "10 June 2026";
let availableSeats = 50;
// Display event information
document.getElementById("eventInfo").innerHTML =

    `Event: ${eventName} <br>
    Date: ${eventDate}`;

// Display initial seat count
document.getElementById("seatCount").innerHTML =

    `Available Seats: ${availableSeats}`;


// Registration function
function registerUser() {

    // Decrease seat count
    availableSeats--;
    document.getElementById("seatCount").innerHTML =
        `Available Seats: ${availableSeats}`;
}