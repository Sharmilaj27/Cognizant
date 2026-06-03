const form = document.getElementById("regForm");

form.addEventListener("submit", function (event) {

    // Prevent default refresh
    event.preventDefault();

    // Capture form values using form.elements
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const selectedEvent = form.elements["event"].value;

    // Error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const eventError = document.getElementById("eventError");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    eventError.textContent = "";

    let isValid = true;

    // Validation
    if (name === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    if (email === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    }

    if (selectedEvent === "") {
        eventError.textContent = "Please select an event";
        isValid = false;
    }

    // Success message
    if (isValid) {
        document.getElementById("message").textContent =
            `Registered successfully for ${selectedEvent}`;
    } else {
        document.getElementById("message").textContent = "";
    }
});