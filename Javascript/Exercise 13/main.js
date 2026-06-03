function submitForm() {

    console.log("Form submission started");

    // Capture inputs
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    console.log("Captured Values:", { name, email });

    // Breakpoint for debugging in Chrome DevTools
    debugger;

    if (!name || !email) {
        console.error("Validation failed: Missing fields");
        document.getElementById("message").textContent =
            "Please fill all fields";
        return;
    }

    const payload = {
        name,
        email
    };

    console.log("Payload to be sent:", payload);

    // Fetch request
    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })

    .then(response => {
        console.log("Response status:", response.status);
        return response.json();
    })

    .then(data => {
        console.log("Success response:", data);

        document.getElementById("message").textContent =
            "Registration Successful ✔️";
    })

    .catch(error => {
        console.error("Error occurred:", error);

        document.getElementById("message").textContent =
            "Registration Failed ❌";
    });
}