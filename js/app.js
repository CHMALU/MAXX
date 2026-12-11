//? ---------------- Tyre Animation ----------------
const baner = document.querySelector('.baner');
baner.addEventListener('animationend', () => {
    baner.classList.add('baner_after_animation');
})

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

//? ---------------- Change Active Link ----------------
const links = document.querySelectorAll(".nav_item");

function activeLink() {
    let sections = document.querySelectorAll("section");
    let passedSections = Array.from(sections).map((sct, i) => {
        console.log(i)
        console.log(sct.getBoundingClientRect().top - header.offsetHeight + (sct.getBoundingClientRect().top - 400))
        return {
            y: sct.getBoundingClientRect().top - header.offsetHeight + (sct.getBoundingClientRect().top - 400),
            id: i,
        };
    })
    .filter((sct) => sct.y <=0);

    let currSectionID = passedSections.at(-1).id;

    links.forEach(l => l.classList.remove("active"));
    if (currSectionID>=0) links[currSectionID].classList.add("active");
}

window.addEventListener('scroll', activeLink);
activeLink();


//? ---------------- Video Opener ----------------
function isElementInViewport(el) {
    var rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)
    );
}

var video = document.querySelector('.about_video');

function checkVideo() {
    if (isElementInViewport(video)) {
        video.play(); // Jeśli jest widoczny, włącz odtwarzanie wideo
    } else {
        video.pause(); // Jeśli nie jest widoczny, zatrzymaj odtwarzanie wideo
    }
}
checkVideo();
window.addEventListener('scroll', checkVideo);

video.play();
setTimeout(function() {
    video.pause();
}, 100);

//? ---------------- Counter Animation ----------------
const about_card = document.querySelector(".about_card_title");
const about_card2 = document.querySelector(".about_card_title2");
let mlPlayed, mlPlayed2 = false;

function hasReached(el) {
    let topPosition = el.getBoundingClientRect().top;

    if(window.innerHeight >= topPosition + el.offsetHeight) return true;
    return false;
}

function updateCount(num, maxNum, timeOut=16){
    let currentNum = +num.innerText;
    let add = Math.round(maxNum/100)
    if (add==0) add=1
    if (add/10 == Math.round(add/10)) add+=1

    if (currentNum < maxNum) {
        num.innerText = currentNum + add;
        setTimeout(() => {
            updateCount(num, maxNum, timeOut);
        }, timeOut);
    }
    else{
        if (num.id == 0){
            num.innerText=maxNum+'+';
        }
    }
}

function isUpdated() {
    if (!mlPlayed){
        if(hasReached(about_card)){
            mlPlayed = true;
            updateCount(about_card, 10000);
        }
    } else if (!mlPlayed2) {
        if(hasReached(about_card2)){
            mlPlayed2 = true;
            updateCount(about_card2, 5, 200);
        }
    }
}

window.addEventListener('scroll', isUpdated);

isUpdated();

//? ---------------- MixUp ----------------
let mixerFeatured = mixitup('.featured_content', {
    selectors: {
        target: '.featured_card'
    },
    animation: {
        duration: 300
    }
});

const linkFeatured = document.querySelectorAll('.featured_item')

function activeFeatured() {
    linkFeatured.forEach(l => l.classList.remove('active_featured'));
    this.classList.add('active_featured');
}
linkFeatured.forEach(l => l.addEventListener('click', activeFeatured))

//? ---------------- Click tyre ----------------
// const featured_card = document.querySelector(".featured_card");

// featured_card.addEventListener('click', (element) => {
//     console.log(element);
// });


//? ---------------- Scroll Reveal ----------------
let sr = ScrollReveal({
    origin: 'top',
    duration: 2500,
    distance: '60px',
    duration: 2500,
});

sr.reveal(".showcase_info .heading", {delay: 300});
sr.reveal(".showcase_info .sub_heading" , {delay: 200});
sr.reveal(".showcase_info .text" , {delay: 200});

sr.reveal(".about_data", {origin: 'left', delay: 500});
sr.reveal(".about_group", {origin: 'right', delay: 500});

sr.reveal(".services .section_title ", {origin: 'bottom', delay: 500});
sr.reveal(".featured_filters", {origin: 'bottom', delay: 600});
sr.reveal(".featured_card", {origin: 'bottom', delay: 200});

sr.reveal(".box-heading", {origin: 'left', delay: 500});
sr.reveal(".map_contaier", {origin: 'right', delay: 500});

sr.reveal(".contact-heading", {origin: 'top', delay: 500});
sr.reveal(".address-info", {origin: 'top', delay: 500});
sr.reveal(".contact-form", {origin: 'bottom', delay: 600});