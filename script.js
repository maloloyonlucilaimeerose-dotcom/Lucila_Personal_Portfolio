
// PERSONAL PORTFOLIO JAVASCRIPT

// Welcome message
console.log("Welcome to Lucila's Personal Portfolio!");

// Show message when website is loaded
document.addEventListener("DOMContentLoaded", function () {

    alert("Welcome to my Personal Portfolio Website!");

    // Select the Home section
    const home = document.getElementById("home");

    console.log("Home section successfully loaded!");

});

// Button functionality
const aboutButton = document.querySelector("#home a");

aboutButton.addEventListener("click", function () {
    console.log("You clicked the About Me button!");
});

// Current year in footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "Copyright " + new Date().getFullYear() +
        " | Lucila Personal Portfolio";
}
