const questions = [
  {
    question: "Which language gives a webpage its structure?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    answer: 1
  },
  {
    question: "What does CSS mainly control?",
    options: ["Page styling and layout", "Database storage", "Server security", "File compression"],
    answer: 0
  },
  {
    question: "Which keyword creates a constant in modern JavaScript?",
    options: ["fixed", "const", "constant", "static"],
    answer: 1
  },
  {
    question: "What does API commonly stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Program Internet",
      "Application Process Instruction",
      "Automated Programming Input"
    ],
    answer: 0
  },
  {
    question: "Which data type is used for true or false values?",
    options: ["String", "Number", "Boolean", "Array"],
    answer: 2
  },
  {
    question: "Which HTML element is normally used for the largest page heading?",
    options: ["<head>", "<title>", "<h6>", "<h1>"],
    answer: 3
  },
  {
    question: "What does JSON primarily provide?",
    options: [
      "A way to style components",
      "A text-based data format",
      "A replacement for HTML",
      "A browser graphics engine"
    ],
    answer: 1
  },
  {
    question: "Which method adds a new item to the end of a JavaScript array?",
    options: ["shift()", "slice()", "push()", "join()"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const counter = document.getElementById("counter");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const scoreEl = document.getElementById("score");
const scoreMessage = document.getElementById("scoreMessage");
const restartBtn = document.getElementById("restartBtn");

function pad(number) {
  return String(number).padStart(2, "0");
}

function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;

  counter.textContent = `${pad(currentQuestion + 1)} / ${pad(questions.length)}`;
  questionNumber.textContent = pad(currentQuestion + 1);
  questionText.textContent = item.question;
  optionsBox.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";

  item.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    button.textContent = optionText;
    button.addEventListener("click", () => chooseAnswer(index, button));
    optionsBox.appendChild(button);
  });

  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "Submit" : "Next";
  nextBtn.disabled = true;

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function chooseAnswer(selectedIndex, selectedButton) {
  if (answered) return;

  answered = true;
  const item = questions[currentQuestion];
  const buttons = [...document.querySelectorAll(".option")];

  buttons.forEach(button => {
    button.disabled = true;
  });

  selectedButton.classList.add("selected");

  if (selectedIndex === item.answer) {
    score++;
    selectedButton.classList.add("correct");
    feedback.textContent = "Correct.";
    feedback.classList.add("good");
  } else {
    selectedButton.classList.add("incorrect");
    buttons[item.answer].classList.add("correct");
    feedback.textContent = `Not quite — the correct answer is "${item.options[item.answer]}".`;
    feedback.classList.add("bad");
  }

  nextBtn.disabled = false;
}

function showResults() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  scoreEl.textContent = `${score} / ${questions.length}`;

  if (score === questions.length) {
    scoreMessage.textContent = "Perfect score. You had the details down.";
  } else if (score >= questions.length * 0.75) {
    scoreMessage.textContent = "Strong result. A couple of details were close.";
  } else if (score >= questions.length * 0.5) {
    scoreMessage.textContent = "Solid start. A quick review should sharpen it up.";
  } else {
    scoreMessage.textContent = "Worth another round. The second attempt is usually better.";
  }
}

nextBtn.addEventListener("click", () => {
  if (!answered) return;

  if (currentQuestion === questions.length - 1) {
    showResults();
  } else {
    currentQuestion++;
    renderQuestion();
  }
});

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizCard.classList.remove("hidden");
  resultCard.classList.add("hidden");
  renderQuestion();
});

renderQuestion();
