/* Automatic Slideshow */

// Get all slideshow elements
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

// Function to display slideshow
function showSlides() {

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide when reaching the end
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* Volunteer Registration Progress */

// Initial progress value
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Function to update progress
function updateProgress() {

    // Update progress bar width
    bar.style.width = progress + "%";

    // Display percentage
    percentage.textContent = progress + "%";

    // Check whether registration is full
    if (progress >= 100) {

        message.textContent = "Registration full!";
        joinButton.disabled = true;

    } else {

        message.textContent = "";
        joinButton.disabled = false;
    }
}

// Join button event
joinButton.addEventListener("click", function () {

    // Increase progress by 10%
    if (progress < 100) {
        progress += 10;
    }

    updateProgress();

});

// Reset button event
resetButton.addEventListener("click", function () {

    // Reset progress to zero
    progress = 0;

    updateProgress();

});


/* FAQ Collapsible Section */

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".collapsible");

// Add click event to each FAQ button
faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the answer belonging to this question
        const panel = this.nextElementSibling;

        // Open or close the answer independently
        panel.classList.toggle("show");

    });

});
