
//? ---------------- Open&Close Navbar Menu ----------------
const nav_close = document.querySelector(".nav_close");
const nav_item = document.querySelectorAll(".nav_item");
const overlay = document.querySelectorAll(".overlay");

nav_close.addEventListener('click', () => {
    document.body.classList.toggle("open");
})

nav_item.forEach((item) => item.addEventListener('click', () => {
    document.body.classList.remove('open');
}))

overlay.forEach(overlay => overlay.addEventListener('click', () => {
    document.body.classList.remove("open");
}));

//? ---------------- Sticky Navbar ----------------
const header = document.querySelector('header');

function stickyNavbar(){
    header.classList.toggle('scrolled', window.pageYOffset > 0);
}

stickyNavbar();

window.addEventListener('scroll', stickyNavbar);

//? ---------------- Scroll Reveal ----------------
let sr = ScrollReveal({
    origin: 'top',
    duration: 2500,
    distance: '60px',
    duration: 2500,
});

sr.reveal(".reference_text", {origin: 'left', delay: 500});
sr.reveal(".photos", {origin: 'right', delay: 500});

sr.reveal(".contact-heading", {origin: 'top', delay: 500});
sr.reveal(".address-info", {origin: 'top', delay: 500});
sr.reveal(".contact-form", {origin: 'bottom', delay: 600});