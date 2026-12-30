const score = Number(localStorage.getItem("quizScore")) || 0;

const total = Number(localStorage.getItem("totalQuestions")) || 5;

const percentage = Math.round((score / total) * 100);

document.getElementById("score").textContent =
    `${score}/${total}`;

document.getElementById("percentage").textContent =
    `${percentage}% Accuracy`;

const message = document.getElementById("message");

if (percentage >= 80) {

    message.textContent = "Excellent! 🎉";

} else if (percentage >= 50) {

    message.textContent = "Good Job! 👍";

} else {

    message.textContent = "Keep Practicing! 💪";

}

function restartQuiz() {

    localStorage.removeItem("quizScore");
    localStorage.removeItem("totalQuestions");

    window.location.href = "../index.html";

}