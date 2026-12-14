
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    menuBtn.textContent =
        navLinks.classList.contains("show") ? "×" : "☰";
});

// Contact form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        document.getElementById("formMessage").textContent =
            "Please fill in all fields.";
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your message is ready.";

    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    // Change this to your own email address
    const recipient = "your.email@example.com";

    window.location.href =
        "mailto:" + recipient +
        "?subject=" + subject +
        "&body=" + body;

    contactForm.reset();
});

// Close mobile menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});
