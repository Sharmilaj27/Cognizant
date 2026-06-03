function registerUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    const message = document.getElementById("message");

    // Show loading state
    message.textContent = "Submitting...";

    const userData = {
        name,
        email
    };

    // Simulate delay using setTimeout
    setTimeout(() => {

        fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        })

        .then(response => {
            if (!response.ok) {
                throw new Error("Network error");
            }
            return response.json();
        })

        .then(data => {
            console.log(data);
            message.textContent = "Registration Successful ✔️";
            message.style.color = "green";
        })

        .catch(error => {
            console.log(error);
            message.textContent = "Registration Failed ❌";
            message.style.color = "red";
        });

    }, 2000);
}