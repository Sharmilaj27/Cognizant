// Event data
const events = [

    {
        name: "Music Festival",
        category: "Music"
    },

    {
        name: "Sports Day",
        category: "Sports"
    },

    {
        name: "Dance Show",
        category: "Music"
    }
];


// DOM elements
const eventContainer = document.getElementById("eventContainer");

const categoryFilter = document.getElementById("categoryFilter");

const searchBox = document.getElementById("searchBox");


// Display events
function displayEvents(eventList) {

    eventContainer.innerHTML = "";

    eventList.forEach(function(event) {

        const card = document.createElement("div");

        card.classList.add("eventCard");

        card.innerHTML =

            `<h3>${event.name}</h3>

             <p>Category: ${event.category}</p>

             <button onclick="registerEvent('${event.name}')">
                Register
             </button>`;

        eventContainer.appendChild(card);
    });
}


// Register button event
function registerEvent(eventName) {

    alert(`Registered for ${eventName}`);
}


// onchange event
categoryFilter.onchange = function () {

    const selectedCategory = categoryFilter.value;

    if(selectedCategory === "All") {

        displayEvents(events);
    }

    else {

        const filteredEvents = events.filter(

            event => event.category === selectedCategory
        );

        displayEvents(filteredEvents);
    }
};


// keydown event
searchBox.addEventListener("keydown", function () {

    const searchText = searchBox.value.toLowerCase();

    const searchedEvents = events.filter(

        event => event.name.toLowerCase().includes(searchText)
    );

    displayEvents(searchedEvents);
});


// Initial display
displayEvents(events);