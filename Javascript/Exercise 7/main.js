// Event data
const events = [
    {
        name: "Music Festival",
        seats: 20
    },
    {
        name: "Sports Day",
        seats: 15
    }
];
// Access DOM element
const eventsContainer = document.querySelector("#events");
// Display events
events.forEach(function(event) {
    // Create event card
    const card = document.createElement("div");
    card.classList.add("eventCard");
    // Add content
    card.innerHTML =
        `<h3>${event.name}</h3>
         <p>Available Seats:
            <span>${event.seats}</span>
         </p>

         <button class="registerBtn">
            Register
         </button>

         <button class="cancelBtn">
            Cancel
         </button>`;


    // Append card
    eventsContainer.appendChild(card);
    // Select elements
    const seatText = card.querySelector("span");

    const registerBtn = card.querySelector(".registerBtn");

    const cancelBtn = card.querySelector(".cancelBtn");
    // Register button
    registerBtn.onclick = function () {

        if(event.seats > 0) {

            event.seats--;

            seatText.textContent = event.seats;
        }
    };
    // Cancel button
    cancelBtn.onclick = function () {
        event.seats++;
        seatText.textContent = event.seats;
    };
});