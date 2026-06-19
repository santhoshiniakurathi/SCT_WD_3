function saveq1() {
    let q1 = document.querySelector('input[name="q1"]:checked');
    if (q1) {
        alert("Question 1 answer saved!");
    } else {
        alert("Please select an answer.");
    }
}
function saveq2() {
    let selectedAnswers = document.querySelectorAll('input[name="q2"]:checked');
    if (selectedAnswers.length > 0) {
        alert("Question 2 answer saved!");
    } else {
        alert("Please select at least one answer.");
    }
}
function saveq3() {
    let q3 = document.getElementById("q3").value.trim();
    if (q3 !== "") {
        alert("Question 3 answer saved!");
    } else {
        alert("Please enter an answer.");
    }
}
function nextQuestion(questionNumber) {
    document.querySelectorAll(".question-page").forEach(page => {
        page.classList.remove("active");
    });
   document.getElementById("question" + questionNumber).classList.add("active");
}
function previousQuestion(questionNumber) {
    document.querySelectorAll(".question-page").forEach(page => {
        page.classList.remove("active");
    });
    document.getElementById("question" + questionNumber).classList.add("active");
}
function submitQuiz() {
    let score = 0;
    let q1 = document.querySelector('input[name="q1"]:checked');
    if (q1 && q1.value === "A") {
        score++;
    }
    let selectedAnswers = [];
    document.querySelectorAll('input[name="q2"]:checked').forEach(option => {
        selectedAnswers.push(option.value);
    });
    let correctAnswers = ["A", "B", "C"];
    if (
        selectedAnswers.length === correctAnswers.length &&
        correctAnswers.every(answer => selectedAnswers.includes(answer))
    ) {
        score++;
    }
    let q3 = document.getElementById("q3").value.trim().toLowerCase();
    if (
        q3 === "cascading style sheets" ||
        q3 === "cascading stylesheet" ||
        q3 === "css"
    ) {
        score++;
    }

    document.querySelectorAll(".question-page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("score").textContent = score;

    if (score >= 2) {
        document.getElementById("message").textContent =
            "Congratulations! You Passed.";
        document.getElementById("message").style.color = "green";
    } else {
        document.getElementById("message").textContent =
            "Better Luck Next Time.";
        document.getElementById("message").style.color = "red";
    }

    document.getElementById("result").style.display = "block";
}