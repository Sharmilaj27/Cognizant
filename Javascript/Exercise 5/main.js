// Event Constructor
function Event(name, date, seats) {
    this.name = name;
    this.date = date;
    this.seats = seats;
}
// Prototype Method
Event.prototype.checkAvailability = function () {

    if(this.seats > 0) {

        return "Seats Available";
    }

    else {

        return "Event Full";
    }
};
// Create Event Objects
const event1 = new Event(
    "Music Festival",

    "10 June 2026",

    50
);
const event2 = new Event(

    "Sports Day",

    "15 June 2026",

    0
);


// Store events in array
const events = [event1, event2];
// Display Events
events.forEach(function(event) {

    document.getElementById("eventList").innerHTML +=

        `<div class="eventCard">

            <h3>${event.name}</h3>

            <p>Date: ${event.date}</p>

            <p>Seats: ${event.seats}</p>

            <p>${event.checkAvailability()}</p>

        </div>`;
});
// Object.entries()
console.log(Object.entries(event1));