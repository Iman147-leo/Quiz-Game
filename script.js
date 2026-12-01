
// =====================================
// 1. QUIZ QUESTIONS
// =====================================

// We have 3 categories.
// Each category contains 5 questions.

const quizData = {

    html: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which HTML tag is used to create a link?",
            options: [
                "<link>",
                "<a>",
                "<href>",
                "<url>"
            ],
            answer: 1
        },
        {
            question: "Which tag is used for the largest heading?",
            options: [
                "<h6>",
                "<head>",
                "<h1>",
                "<heading>"
            ],
            answer: 2
        },
        {
            question: "Which tag is used to insert an image?",
            options: [
                "<image>",
                "<img>",
                "<picture>",
                "<src>"
            ],
            answer: 1
        },
        {
            question: "Which attribute provides alternative text for an image?",
            options: [
                "title",
                "src",
                "alt",
                "href"
            ],
            answer: 2
        }
    ],

    css: [
        {
            question: "What does CSS stand for?",
            options: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style System",
                "Colorful Style Sheets"
            ],
            answer: 1
        },
        {
            question: "Which property changes text color?",
            options: [
                "background",
                "font-size",
                "color",
                "text-style"
            ],
            answer: 2
        },
        {
            question: "Which property makes text bold?",
            options: [
                "font-weight",
                "font-color",
                "text-align",
                "font-style"
            ],
            answer: 0
        },
        {
            question: "Which CSS property adds space inside an element?",
            options: [
                "margin",
                "padding",
                "border",
                "outline"
            ],
            answer: 1
        },
        {
            question: "Which CSS layout system is one-dimensional?",
            options: [
                "Grid",
                "Flexbox",
                "Float",
                "Position"
            ],
            answer: 1
        }
    ],

    javascript: [
        {
            question: "Which keyword declares a variable in JavaScript?",
            options: [
                "int",
                "string",
                "let",
                "define"
            ],
            answer: 2
        },
        {
            question: "Which method displays output in the console?",
            options: [
                "print()",
                "console.log()",
                "display()",
                "writeConsole()"
            ],
            answer: 1
        },
        {
            question: "Which symbol is used for strict equality?",
            options: [
                "=",
                "==",
                "===",
                "!="
            ],
            answer: 2
        },
        {
            question: "Which keyword is used to define a function?",
            options: [
                "function",
                "method",
                "func",
                "define"
            ],
            answer: 0
        },
        {
            question: "Which method adds an item to the end of an array?",
            options: [
                "pop()",
                "shift()",
                "push()",
                "slice()"
            ],
            answer: 2
        }
    ]

};


// =====================================
// 2. SELECT HTML ELEMENTS
// =====================================

// Screens
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

// Buttons
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

// Quiz elements
const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers-container");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");
const currentCategory = document.getElementById("current-category");
const feedback = document.getElementById("feedback");

// Result elements
const finalScore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");


// =====================================
// 3. QUIZ VARIABLES
// =====================================

let selectedCategory = "html";

let questions = [];

let currentQuestionIndex = 0;

let score = 0;

let timeLeft = 15;

let timerInterval = null;

let answered = false;


// =====================================
// 4. CATEGORY SELECTION
// =====================================

// Select a category before starting the quiz.

const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Save selected category
        selectedCategory = this.dataset.category;

        // Remove active class from all buttons
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected button
        this.classList.add("active");

    });

});


// =====================================
// 5. START QUIZ
// =====================================

function startQuiz() {

    // Get questions for selected category
    questions = quizData[selectedCategory];

    // Reset quiz values
    currentQuestionIndex = 0;
    score = 0;

    // Hide start and result screens
    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");

    // Show quiz screen
    quizScreen.classList.remove("hidden");

    // Display selected category
    currentCategory.textContent =
        selectedCategory.toUpperCase();

    // Load first question
    showQuestion();

}


// =====================================
// 6. DISPLAY QUESTION
// =====================================

function showQuestion() {

    // Stop previous timer
    clearInterval(timerInterval);

    // Reset answer status
    answered = false;

    // Get current question
    const currentQuestion = questions[currentQuestionIndex];

    // Display question text
    questionElement.textContent =
        currentQuestion.question;

    // Update question number
    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    // Update score
    scoreElement.textContent = `Score: ${score}`;

    // Update progress bar
    const progress =
        ((currentQuestionIndex + 1) / questions.length) * 100;

    progressFill.style.width = progress + "%";

    // Clear old answer buttons
    answersContainer.innerHTML = "";

    // Clear feedback
    feedback.textContent = "";
    feedback.className = "";

    // Hide next button
    nextBtn.classList.add("hidden");

    // Create answer buttons
    currentQuestion.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("answer-btn");

        button.textContent = option;

        // Check answer when clicked
        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        answersContainer.appendChild(button);

    });

    // Start timer
    startTimer();

}


// =====================================
// 7. TIMER FUNCTION
// =====================================

function startTimer() {

    // Reset timer to 15 seconds
    clearInterval(timerInterval);

    timeLeft = 15;

    timerElement.textContent = timeLeft;

    timerInterval = setInterval(function() {

        timeLeft--;

        timerElement.textContent = timeLeft;

        // When time finishes
        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            if (!answered) {

                // Mark question as answered
                answered = true;

                feedback.textContent = "⏰ Time's up!";

                feedback.className = "wrong-text";

                // Show correct answer
                showCorrectAnswer();

                // Show next button
                nextBtn.classList.remove("hidden");

            }

        }

    }, 1000);

}


// =====================================
// 8. CHECK ANSWER
// =====================================

function checkAnswer(selectedIndex) {

    // Prevent multiple answers
    if (answered) {
        return;
    }

    answered = true;

    // Stop timer
    clearInterval(timerInterval);

    // Get correct answer
    const correctIndex =
        questions[currentQuestionIndex].answer;

    // Get all answer buttons
    const buttons =
        answersContainer.querySelectorAll(".answer-btn");

    // Disable all buttons
    buttons.forEach(button => {
        button.disabled = true;
    });

    // Check selected answer
    if (selectedIndex === correctIndex) {

        // Increase score
        score++;

        feedback.textContent = "🎉 Correct Answer!";

        feedback.className = "correct-text";

        // Highlight correct answer
        buttons[selectedIndex].classList.add("correct");

    } else {

        feedback.textContent = "❌ Wrong Answer!";

        feedback.className = "wrong-text";

        // Highlight wrong answer
        buttons[selectedIndex].classList.add("wrong");

        // Show correct answer
        buttons[correctIndex].classList.add("correct");

    }

    // Update score
    scoreElement.textContent = `Score: ${score}`;

    // Show next button
    nextBtn.classList.remove("hidden");

}


// =====================================
// 9. SHOW CORRECT ANSWER
// =====================================

function showCorrectAnswer() {

    const correctIndex =
        questions[currentQuestionIndex].answer;

    const buttons =
        answersContainer.querySelectorAll(".answer-btn");

    // Disable all answer buttons
    buttons.forEach(button => {
        button.disabled = true;
    });

    // Highlight correct option
    buttons[correctIndex].classList.add("correct");

}


// =====================================
// 10. NEXT QUESTION
// =====================================

function nextQuestion() {

    // Stop timer
    clearInterval(timerInterval);

    currentQuestionIndex++;

    // Check if all questions are finished
    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        // Show final result
        showResult();

    }

}


// =====================================
// 11. RESULT SCREEN
// =====================================

function showResult() {

    // Stop timer
    clearInterval(timerInterval);

    // Hide quiz screen
    quizScreen.classList.add("hidden");

    // Show result screen
    resultScreen.classList.remove("hidden");

    // Calculate percentage
    const totalPercentage =
        Math.round((score / questions.length) * 100);

    // Display final score
    finalScore.textContent =
        `${score} / ${questions.length}`;

    // Display percentage
    percentage.textContent =
        totalPercentage + "%";

    // Performance message
    if (totalPercentage === 100) {

        resultMessage.textContent =
            "🏆 Excellent! Perfect Score!";

    } else if (totalPercentage >= 60) {

        resultMessage.textContent =
            "🎉 Great Job! Keep it up!";

    } else {

        resultMessage.textContent =
            "📚 Keep Practicing! You can do it!";

    }

}


// =====================================
// 12. RESTART QUIZ
// =====================================

// Play Again button
restartBtn.addEventListener("click", function() {

    startQuiz();

});


// =====================================
// 13. BACK TO HOME
// =====================================

homeBtn.addEventListener("click", function() {

    // Stop timer
    clearInterval(timerInterval);

    // Hide other screens
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");

    // Show start screen
    startScreen.classList.remove("hidden");

});


// =====================================
// 14. BUTTON EVENTS
// =====================================

// Start quiz
startBtn.addEventListener("click", startQuiz);

// Next question
nextBtn.addEventListener("click", nextQuestion);
