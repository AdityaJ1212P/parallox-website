let stars = document.querySelector(".stars");
let moon = document.querySelector(".moon");
let title = document.querySelector("#title");

window.addEventListener("scroll", () => {

    let value = window.scrollY;

    stars.style.transform =
        `translateY(${value * 0.3}px)`;

    moon.style.transform =
        `translateY(${value * 0.6}px)`;

    title.style.transform =
        `translateY(${value * 1}px)`;
});