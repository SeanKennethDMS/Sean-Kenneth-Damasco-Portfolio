const typingEl = document.getElementById("typing");
const cursorEl = document.getElementById("cursor");
const text = "Sean Kenneth!";
let interval;

document.querySelector("h1").addEventListener("mouseenter", () => {
  typingEl.textContent = ""; // reset
  let i = 0;

  clearInterval(interval);
  interval = setInterval(() => {
    typingEl.textContent += text[i];
    i++;
    if (i === text.length) {
      clearInterval(interval);
    }
  }, 150); // typing speed (ms per letter)
});

document.querySelector("h1").addEventListener("mouseleave", () => {
  clearInterval(interval);
  typingEl.textContent = text; // show full text again when hover ends
});
