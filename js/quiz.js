let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

let timeLeft = 600;
let timerInterval;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const progress = document.getElementById("progress");
const progressPercent = document.getElementById("progress-percent");
const timerElement = document.getElementById("timer");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// Display question
function loadQuestion() {

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const percentage =
        ((currentQuestion + 1) / questions.length) * 100;

    progress.style.width = percentage + "%";
    progressPercent.textContent = Math.round(percentage) + "%";

    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {

        const div = document.createElement("div");

        div.className = "option";
        div.textContent = option;

        if (userAnswers[currentQuestion] === index) {
            div.classList.add("selected");
        }

        div.addEventListener("click", () => {

            userAnswers[currentQuestion] = index;

            loadQuestion();

        });

        optionsElement.appendChild(div);

    });

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
        ? "Submit Quiz"
        : "Next →";
}

// Previous question
prevBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;
        loadQuestion();

    }

});

// Next question
nextBtn.addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        submitQuiz();

    }

});

// Calculate score
function submitQuiz() {

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            score++;
        }

    });

    localStorage.setItem("quizScore", score);
    localStorage.setItem("totalQuestions", questions.length);

    window.location.href = "result.html";

}

// Countdown timer
function startTimer() {

    timerInterval = setInterval(() => {

        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerElement.textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        if (timeLeft <= 0) {

            submitQuiz();

        }

    }, 1000);

}

// Start quiz
loadQuestion();
startTimer();