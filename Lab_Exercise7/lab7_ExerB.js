// Get the form and its input fields
const form = document.getElementById("join-form");

const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Get progress bar and message elements
const progressBar = document.getElementById("progress-bar");
const progressMessage = document.getElementById("progress-message");

// Function to calculate form progress
function updateProgress() {

    let completedFields = 0;

    // Check how many fields are filled
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Each completed field represents 25%
    let percentage = completedFields * 25;

    // Update progress bar width and text
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Display message based on progress
    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "Complete the form to continue.";
    }
}

// Listen for changes in every form field
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);

});

// Handle form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether all fields are completed
    if (form.checkValidity() && progressBar.textContent === "100%") {

        alert("Thank you for joining KampusFit Club!");

        form.reset();
        updateProgress();

    } else {

        alert("Please complete all fields.");

    }

});

// Set initial progress to 0%
updateProgress();
