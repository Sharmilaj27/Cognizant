// Event array
const events = [];


// Add Event Function
function addEvent(name, category, seats) {

    events.push({
        name,
        category,
        seats
    });
}


// Register User Function
function registerUser(eventName) {

    let event = events.find(

        event => event.name === eventName
    );

    if(event && event.seats > 0) {

        event.seats--;

        alert(`Registered for ${eventName}`);
    }

    else {

        alert("No seats available");
    }
}


// Filter Events Function
function filterEventsByCategory(category, callback) {

    let filteredEvents = events.filter(

        event => event.category === category
    );

    callback(filteredEvents);
}


// Closure Example
function registrationTracker(category) {

    let totalRegistrations = 0;

    return function () {

        totalRegistrations++;

        console.log(

            `${category} Registrations: ${totalRegistrations}`
        );
    };
}


// Create closure tracker
const musicTracker = registrationTracker("Music");


// Add events
addEvent("Music Festival", "Music", 50);

addEvent("Sports Day", "Sports", 30);

addEvent("Food Fair", "Food", 20);


// Display events
function displayEvents(eventArray) {
    document.getElementById("eventList").innerHTML = "";
    eventArray.forEach(function(event) {
        document.getElementById("eventList").innerHTML +=

            `<div class="eventCard">

                <h3>${event.name}</h3>

                <p>Category: ${event.category}</p>

                <p>Seats: ${event.seats}</p>

                <button onclick="registerUser('${event.name}')">
                    Register
                </button>
            </div>`;
    });
}


// Display all events initially
displayEvents(events);
// Filter example with callback
filterEventsByCategory(
    "Music",
    function(filteredEvents) {
        console.log(filteredEvents);
    }
);
// Closure function call
musicTracker();
musicTracker();