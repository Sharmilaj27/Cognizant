// Event array
const events = [];
// Add events using push()
events.push({
    name: "Music Festival",
    category: "Music"
});

events.push({
    name: "Baking Workshop",
    category: "Workshop"
});

events.push({
    name: "Dance Show",
    category: "Music"
});


// Filter only music events
const musicEvents = events.filter(
    event => event.category === "Music"
);

console.log(musicEvents);
// Format display using map()
const formattedEvents = events.map(
    event => `Workshop on ${event.name}`
);

console.log(formattedEvents);
// Display events
events.forEach(function(event) {
    document.getElementById("eventList").innerHTML +=

        `<div class="eventCard">

            <h3>${event.name}</h3>

            <p>Category: ${event.category}</p>

        </div>`;
});