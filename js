// Welcome Message
window.onload = function() {
    console.log("Welcome to CyberShield Website!");
};

// Explore Domains Button
document.querySelector(".btn").addEventListener("click", function() {
    alert("Welcome to CyberShield! Explore Cybersecurity Domains.");
});

// Navigation Active Effect
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.forEach(function(item) {
            item.style.color = "#e2e8f0";
        });

        this.style.color = "#00ff88";
    });
});

// Card Hover Effect
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("mouseenter", function() {
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", function() {
        card.style.transform = "translateY(0)";
    });
});
