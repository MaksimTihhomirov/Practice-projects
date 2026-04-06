const text = document.querySelector("#text");
const changeBtn = document.querySelector("#changeBtn");

const nameInput = document.querySelector("#nameInput");
const greetBtn = document.querySelector("#greetBtn");
const output = document.querySelector("#output");

let clickCount = 0;

// Change text button
changeBtn.addEventListener("click", function () {
  clickCount++;

  if (clickCount === 1) {
    text.textContent = "Text changed with JavaScript";
  } else {
    text.textContent = `Clicked ${click