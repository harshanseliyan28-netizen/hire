const text = "Ramadan Mubarak Fathima! 🌙✨ May your life be filled with peace, happiness, and endless blessings. Never forget to smile 😊";

const messageElement = document.getElementById("message");

let index = 0;

function typeEffect() {
  if (index < text.length) {
    messageElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 50);
  }
}

setTimeout(() => {
  messageElement.style.opacity = 1;
  typeEffect();
}, 500);