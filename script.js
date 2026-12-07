// Welcome Message

document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to Manchanayaka Products Website!");

});


// Navigation Menu Interaction

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("You clicked: " + link.textContent);

    });

});


// Back to Top Button

const topButton = document.createElement("button");

topButton.textContent = "↑ Back to Top";

topButton.id = "topButton";

topButton.style.display = "none";
topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "10px 15px";
topButton.style.backgroundColor = "#245c35";
topButton.style.color = "white";
topButton.style.border = "none";
topButton.style.borderRadius = "5px";
topButton.style.cursor = "pointer";

document.body.appendChild(topButton);


// Show Button When Scrolling

window.addEventListener("scroll", function() {

    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


// Scroll to Top

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Contact Message

console.log("Thank you for visiting Manchanayaka Products!");

