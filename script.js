const quizData = [
    {
        question: "who is CEO of ISRO",
        options: ["S.Somnath", "S.r krishan", "Daltan", "C.Balachari"],
        answer: 0
    },
    {
        question: "What is 5 + 7?",
        options: ["10", "12", "14", "15"],
        answer: 1
    },
    {
        question: " which the  Toughest exam  of India ?",
        options: ["UPSC", "IIT INTRANCE EXAM", "GATE", "CLAT"],
        answer: 0
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: 2
    }
];

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    resetState();
    const currentQuestion = quizData[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    optionsContainer.innerHTML = "";
    nextButton.classList.add("hidden");
    resultContainer.classList.add("hidden");
}

function selectAnswer(selectedIndex) {
    const currentQuestion = quizData[currentQuestionIndex];
    if (selectedIndex === currentQuestion.answer) {
        score++;
    }
    nextButton.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    resetState();
    resultContainer.classList.remove("hidden");
    scoreElement.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

nextButton.onclick = nextQuestion;

// Initialize Quiz
loadQuestion();
