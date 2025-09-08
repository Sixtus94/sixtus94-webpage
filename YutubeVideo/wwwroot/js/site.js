// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

const animatedText = document.getElementById('animated-text');

let opacity = 0;
let increment = 0.01;

function animatedText() {
    opacity += increment;
    animatedText.style.opacity = opacity;

    if (opacity >= 1 || opacity <= 0) {
        increment *= -1;
    }
    requestAnimationFrame(animatedText);
}

animatedText();
