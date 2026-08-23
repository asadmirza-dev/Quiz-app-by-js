const questions = [
    {
        question: "Which programming language is known as the 'Language of the Web'?",
        answers: [
            { text: "Python", correct: false },
            { text: "Java", correct: false },
            { text: "JavaScript", correct: true },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "Which Pakistani city is famously known as the 'City of Oranges'?",
        answers: [
            { text: "Karachi", correct: false },
            { text: "Multan", correct: false },
            { text: "Sargodha", correct: true },
            { text: "Lahore", correct: false }
        ]
    },
    {
        question: "Which country has the highest total population in the world?",
        answers: [
            { text: "India", correct: true },
            { text: "China", correct: false },
            { text: "United States", correct: false },
            { text: "Indonesia", correct: false }
        ]
    },
    {
        question: "Who was the final Prophet in Islam?",
        answers: [
            { text: "Prophet Muhammad (S.A.W)", correct: true },
            { text: "Prophet Isa (A.S)", correct: false },
            { text: "Prophet Musa (A.S)", correct: false },
            { text: "Prophet Ibrahim (A.S)", correct: false }
        ]
    },
    {
        question: "Which company developed the JavaScript language in 1995?",
        answers: [
            { text: "Microsoft", correct: false },
            { text: "Netscape", correct: true },
            { text: "Google", correct: false },
            { text: "Sun Microsystems", correct: false }
        ]
    }
];

const questionElement = document.querySelector("#questionbtn");
const answerButtons = document.querySelector("#ans-btn");
const nextButton = document.querySelector("#next-btn");
const progressText = document.querySelector("#progress-text");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next Question";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    
    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;
    progressText.innerHTML = `Question ${questionNo}/${questions.length}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btns");
        answerButtons.appendChild(button);

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    let percentage = Math.round((score / questions.length) * 100);
    
    progressText.innerHTML = "Completed";
    questionElement.innerHTML = `Quiz Finished!<br><br> You scored <strong>${score}</strong> out of <strong>${questions.length}</strong> (${percentage}%).`;
    
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();