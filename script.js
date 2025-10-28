const textDisplay = document.getElementById("text-display");
const inputBox = document.getElementById("input-box");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("start-btn");

const paragraphs = [
  "JavaScript allows you to create dynamically updating content and control multimedia.",
  "Typing speed tests measure how quickly and accurately you can type words or characters.",
  "CSS gives style to your web pages and can create beautiful animations.",
  "Frontend development combines creativity and logic to bring designs to life.",
  "Practice regularly to improve your speed, accuracy, and confidence while typing."
];

let timeLeft = 60;
let timer;
let currentParagraph = "";
let charIndex = 0;
let mistakes = 0;
let isTyping = false;

// Load random paragraph
function loadParagraph() {
  const randomIndex = Math.floor(Math.random() * paragraphs.length);
  textDisplay.innerHTML = "";
  currentParagraph = paragraphs[randomIndex];

  currentParagraph.split("").forEach((ch) => {
    const span = document.createElement("span");
    span.innerText = ch;
    textDisplay.appendChild(span);
  });
}

// Start Test
function startTest() {
  inputBox.value = "";
  inputBox.disabled = false;
  inputBox.focus();
  charIndex = 0;
  mistakes = 0;
  isTyping = false;
  timeLeft = 60;
  timerEl.innerText = timeLeft;
  wpmEl.innerText = 0;
  accuracyEl.innerText = "0%";
  loadParagraph();

  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);
}

// Timer
function updateTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    timerEl.innerText = timeLeft;
    calculateWPM();
  } else {
    clearInterval(timer);
    inputBox.disabled = true;
    alert("⏰ Time’s up! Try again.");
  }
}

// Typing Handler
inputBox.addEventListener("input", () => {
  const characters = textDisplay.querySelectorAll("span");
  const typedChar = inputBox.value.split("")[charIndex];

  if (charIndex < characters.length) {
    if (!isTyping) {
      isTyping = true;
    }

    if (typedChar == null) {
      charIndex--;
      characters[charIndex]?.classList.remove("correct", "incorrect");
    } else {
      if (typedChar === characters[charIndex].innerText) {
        characters[charIndex].classList.add("correct");
      } else {
        characters[charIndex].classList.add("incorrect");
        mistakes++;
      }
      charIndex++;
    }
  } else {
    clearInterval(timer);
    inputBox.disabled = true;
  }

  calculateWPM();
});

// WPM and Accuracy
function calculateWPM() {
  let correctChars = charIndex - mistakes;
  let timeSpent = 60 - timeLeft;
  let wpm = timeSpent > 0 ? Math.round((correctChars / 5 / timeSpent) * 60) : 0;
  wpmEl.innerText = wpm;

  let accuracy = charIndex > 0 ? Math.round((correctChars / charIndex) * 100) : 0;
  accuracyEl.innerText = accuracy + "%";
}

startBtn.addEventListener("click", startTest);
