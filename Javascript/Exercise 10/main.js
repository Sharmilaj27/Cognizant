// let and const
const portalName = "Local Community Event Portal";

let totalSeats = 50;


// Default parameters
function registerUser(name = "Guest", event = "General Event") {
    return `${name} registered for ${event}`;
}


// Event object
const eventObj = {
    name: "Music Festival",
    date: "2026-06-10",
    seats: 20,
    category: "Music"
};


// Array of events
const events = [
    { name: "Music Festival", category: "Music" },
    { name: "Sports Day", category: "Sports" },
    { name: "Food Fair", category: "Food" }
];


// Demo function (called from HTML button)
function runDemo() {

    let output = "";

    // Default params
    output += registerUser() + "\n";
    output += registerUser("Sharmila", "Sports Day") + "\n\n";

    // Destructuring
    const { name, date, seats, category } = eventObj;

    output += `Event Name: ${name}\n`;
    output += `Date: ${date}\n`;
    output += `Seats: ${seats}\n`;
    output += `Category: ${category}\n\n`;

    // Spread operator (clone before filtering)
    const clonedEvents = [...events];

    const musicEvents = clonedEvents.filter(
        event => event.category === "Music"
    );

    output += "All Events:\n" + JSON.stringify(clonedEvents, null, 2) + "\n\n";
    output += "Music Events:\n" + JSON.stringify(musicEvents, null, 2);

    document.getElementById("output").textContent = output;
}