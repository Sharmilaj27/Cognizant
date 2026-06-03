// Using then() and catch()

fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())

    .then(data => {

        console.log(data);
    })

    .catch(error => {
        console.log(error);
    });


// Using async/await

const loader = document.getElementById("loader");

const eventContainer = document.getElementById("eventContainer");


async function fetchEvents() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        const data = await response.json();

        loader.style.display = "none";

        data.slice(0, 5).forEach(event => {
            eventContainer.innerHTML +=
                `<div class="eventCard">
                    <h3>${event.title}</h3>
                 </div>`;
        });
    }

    catch(error) {

        console.log(error);
    }
}
fetchEvents();