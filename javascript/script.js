let count = 0;

const counterText = document.querySelector("#counter");
const increaseBtn = document.querySelector("#increaseBtn");
const resetBtn = document.querySelector("#resetBtn");

function updateCounter() {
  counterText.textContent = count;
}

increaseBtn.addEventListener("click", function () {
  count++;
  updateCounter();
});

resetBtn.addEventListener("click", function () {
  count = 0;
  updateCounter();
});

const ageInput = document.querySelector("#ageInput");
const checkBtn = document.querySelector("#checkBtn");
const result = document.querySelector("#result");

checkBtn.addEventListener("click", function () {
  const age = Number(ageInput.value);

  if (!age) {
    result.textContent = "Please enter a valid age";
    return;
  }

  if (age >= 18) {
    result.textContent = "You are an adult";
  } else {
    result.textContent = "You are under 18";
  }
});