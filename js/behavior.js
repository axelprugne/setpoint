// Step 1: check that this file is really running (open the console to see it)
console.log("behavior.js is running");

// ---------- Listener 1: make the page react ----------
// 1. Select the elements and store them in variables
const title = document.querySelector(".page-title");
const helloButton = document.querySelector(".say-hello");

// 2. A named function that changes the title text
function sayHello() {
  title.textContent = "See you on the court! 🏐";
}

// 3. Attach the function (not a call!) to a click listener
helloButton.addEventListener("click", sayHello);

// ---------- Listener 2: a copy button that actually helps ----------
const email = document.querySelector(".email");
const copyButton = document.querySelector(".copy-email");
const copyLabel = document.querySelector(".copy-label");

function copyEmail() {
  // Read the text from the page and hand it to the browser's clipboard
  navigator.clipboard.writeText(email.textContent);

  // Give the user some feedback
  copyLabel.textContent = "Copied!";

  // Bonus: put the label back after 2 seconds (2000 milliseconds)
  setTimeout(() => {
    copyLabel.textContent = "Copy my email";
  }, 2000);
}

copyButton.addEventListener("click", copyEmail);
