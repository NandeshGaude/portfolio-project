const texts = [
  "Full Stack Developer",
  "AI Enthusiast",
  "UI/UX Learner"
];

let count = 0;
let index = 0;
let currentText = "";
let isDeleting = false;
let speed = 120;

function typeEffect() {
  const element = document.getElementById("typing");

  if (!element) return;

  currentText = texts[count];

  // Typing forward
  if (!isDeleting) {
    element.textContent = currentText.substring(0, index + 1);
    index++;
    speed = 120;
  }

  // Deleting
  else {
    element.textContent = currentText.substring(0, index - 1);
    index--;
    speed = 60;
  }

  // Switch to deleting
  if (!isDeleting && index === currentText.length) {
    isDeleting = true;
    speed = 1200; // pause at full text
  }

  // Move to next text
  if (isDeleting && index === 0) {
    isDeleting = false;
    count = (count + 1) % texts.length;
    speed = 300;
  }

  setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);