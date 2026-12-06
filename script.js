
// ======================================
// QUIZMASTER - ONLINE QUIZ SYSTEM
// ======================================

// Quiz Questions
const questions = [
    {
        question: "Which language is primarily used for web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["CSS", "C", "Python", "SQL"],
        answer: "CSS"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["##", "//", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "Which of the following is an operating system?",
        options: ["Python", "Linux", "HTML", "MySQL"],
        answer: "Linux"
    },
    {
        question: "What is the full form of RAM?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Active Memory",
            "Rapid Action Module"
        ],
        answer: "Random Access Memory"
    },
    {
        question: "Which Git command displays commit history?",
        options: ["git push", "git add", "git log", "git init"],
        answer: "git log"
    }
];

// ======================================
// QUIZ VARIABLES
// ======================================

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];

// ======================================
// HTML ELEMENT REFERENCES
// ======================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const progress = document.getElementById("progress");

const answerFeedback = document.getElementById("answer-feedback");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const reviewContainer = document.getElementById("review-container");

// ======================================
// START QUIZ
// ======================================

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    userAnswers = [];

    questions.sort(() => Math.random() - 0.5);

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

// ======================================
// DISPLAY QUESTION
// ======================================

function showQuestion() {

    selectedAnswer = null;
    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "See Results →"
            : "Next Question →";

    answerFeedback.classList.add("hidden");
    answerFeedback.innerHTML = "";

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionElement.textContent = q.question;

    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.classList.add("option");

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsContainer.appendChild(button);
    });

    // Animate question entrance
    const questionCard = document.querySelector(".question-card");

    questionCard.classList.remove("question-enter");
    void questionCard.offsetWidth;
    questionCard.classList.add("question-enter");
}

// ======================================
// SELECT AND VALIDATE ANSWER
// ======================================

function selectAnswer(button, answer) {

    // Prevent multiple selections
    if (selectedAnswer !== null) return;

    selectedAnswer = answer;

    const correctAnswer = questions[currentQuestion].answer;
    const isCorrect = answer === correctAnswer;

    // Save student's answer
    userAnswers.push({
        question: questions[currentQuestion].question,
        selected: answer,
        correct: correctAnswer,
        isCorrect: isCorrect
    });

    // Disable all answer buttons
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.disabled = true;
    });

    // Highlight correct answer
    allOptions.forEach(option => {

        const optionText = option.textContent.substring(3);

        if (optionText === correctAnswer) {
            option.classList.add("correct");
        }

        if (optionText === answer && !isCorrect) {
            option.classList.add("incorrect");
        }
    });

    // Update score
    if (isCorrect) {
        score++;
    }

    scoreDisplay.textContent = `Score: ${score}`;

    // Update progress
    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    // Display immediate feedback
    answerFeedback.classList.remove("hidden");

    if (isCorrect) {

        answerFeedback.className =
            "answer-feedback feedback-correct";

        answerFeedback.innerHTML = `
            <strong>✓ Correct Answer!</strong>
            <span>Excellent work! Keep it up.</span>
        `;

    } else {

        answerFeedback.className =
            "answer-feedback feedback-incorrect";

        answerFeedback.innerHTML = `
            <strong>✕ Incorrect Answer</strong>
            <span>Correct answer: ${correctAnswer}</span>
        `;
    }

    nextBtn.disabled = false;
}

// ======================================
// NEXT QUESTION
// ======================================

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// ======================================
// DISPLAY FINAL RESULTS
// ======================================

function showResult() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    progress.style.width = "100%";

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    finalScore.textContent =
        `${score} / ${questions.length} (${percentage}%)`;

    // Performance message
    if (percentage >= 80) {

        resultMessage.textContent =
            "Outstanding performance! You have excellent knowledge.";

    } else if (percentage >= 50) {

        resultMessage.textContent =
            "Good job! Keep practising to improve your score.";

    } else {

        resultMessage.textContent =
            "Keep learning! Review your mistakes and try again.";
    }

    // Detailed answer statistics
    const correctCount = userAnswers.filter(
        answer => answer.isCorrect
    ).length;

    const incorrectCount = questions.length - correctCount;

    reviewContainer.innerHTML = `
        <div class="review-stats">
            <div>
                <strong class="review-green">${correctCount}</strong>
                <span>Correct</span>
            </div>

            <div>
                <strong class="review-red">${incorrectCount}</strong>
                <span>Incorrect</span>
            </div>
        </div>

        <h3 class="review-heading">Answer Review</h3>

        <div id="review-list"></div>
    `;

    const reviewList = document.getElementById("review-list");

    userAnswers.forEach((answer, index) => {

        const reviewItem = document.createElement("div");

        reviewItem.className = answer.isCorrect
            ? "review-item review-item-correct"
            : "review-item review-item-incorrect";

        const status = answer.isCorrect
            ? "✓ Correct"
            : "✕ Incorrect";

        reviewItem.innerHTML = `
            <div class="review-top">
                <strong>Question ${index + 1}</strong>
                <span>${status}</span>
            </div>

            <p class="review-question"></p>

            <p class="review-answer"></p>

            <p class="review-correct"></p>
        `;

        reviewItem.querySelector(".review-question").textContent =
            answer.question;

        reviewItem.querySelector(".review-answer").textContent =
            `Your answer: ${answer.selected}`;

        reviewItem.querySelector(".review-correct").textContent =
            `Correct answer: ${answer.correct}`;

        reviewList.appendChild(reviewItem);
    });
}
