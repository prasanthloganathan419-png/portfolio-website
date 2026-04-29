// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {

    // Show welcome message in console
    console.log("Website Loaded Successfully!");

    // Example: Click event on header title
    const title = document.querySelector("h1");
    title.addEventListener("click", function () {
        alert("You clicked the title!");
    });

    // Example: Change section text on button click
    const section = document.querySelector("section");

    // Create a button dynamically
    const button = document.createElement("button");
    button.textContent = "Click Me";
    button.style.marginTop = "10px";
    section.appendChild(button);

    button.addEventListener("click", function () {
        section.querySelector("p").textContent = "Text changed using JavaScript!";
    });

});