
// Select Navigation Elements

const menuToggle = document.querySelector(".menu_toggle");
const navButton = document.querySelector(".nav_button");
const menuIcon = menuToggle.querySelector("i");


// Open and Close Mobile Menu

function toggleMenu(isOpen) {

    navButton.classList.toggle("open", isOpen);

    menuIcon.classList.toggle("fa-bars", !isOpen);

    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

}


// Hamburger Button Click

menuToggle.addEventListener("click", () => {

    toggleMenu(!navButton.classList.contains("open"));

});


// Close Menu After Clicking a Navigation Link

document.querySelectorAll(".nav_button a").forEach(link => {

    link.addEventListener("click", () => {

        toggleMenu(false);

    });

});


// Close Menu When Clicking Outside

document.addEventListener("click", (event) => {

    if (!navButton.contains(event.target) &&
        !menuToggle.contains(event.target)) {

        toggleMenu(false);

    }

});


// Close Menu When Pressing Escape

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        if (navButton.classList.contains("open")) {
            toggleMenu(false);
            menuToggle.focus();
        }

    }

});


// Reset Menu When Switching to Desktop

window.addEventListener("resize", () => {

    if (window.innerWidth > 1100) {

        toggleMenu(false);

    }

});
