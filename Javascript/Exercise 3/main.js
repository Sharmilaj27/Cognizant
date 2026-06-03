// Event data
const events = [
    {
        name: "Music Festival",
        date: "2026-06-10",
        seats: 20
    },

    {
        name: "Sports Day",
        date: "2025-05-10",
        seats: 15
    },

    {
        name: "Food Fair",
        date: "2026-07-15",
        seats: 0
    }
];

// Current date
const today = new Date();
// Display valid events
events.forEach(function(event) {
    let eventDate = new Date(event.date);

    // Check upcoming events with seats
    if(eventDate > today && event.seats > 0) {
        document.getElementById("eventList").innerHTML +=
            `<div class="eventCard">
                <h3>${event.name}</h3>
                <p>Date: ${event.date}</p>
                <p>Available Seats: ${event.seats}</p>
                <button onclick="register('${event.name}')">
                    Register
                </button>
            </div>`;
    }

    else {
        console.log(`${event.name} is hidden`);
    }
});
// Registration function
function register(eventName) {
    try {
        let selectedEvent = events.find(
            event => event.name === eventName
        );
        if(selectedEvent.seats <= 0) {
            throw new Error("No seats available");
        }
        selectedEvent.seats--;
        alert(`Registered for ${eventName}`);

    }

    catch(error) {

        alert(error.message);
    }
}