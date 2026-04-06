const btn = document.querySelector("#btn");
const text = document.querySelector("#text");

// simple change to simulate commits
let changed = false;

btn.addEventListener("click", () => {
  if (!changed) {
    text.textContent = "Text changed (new version)";
    changed = true;
  } else {
    text.textContent = "Original text";
    changed = false;
  }
});