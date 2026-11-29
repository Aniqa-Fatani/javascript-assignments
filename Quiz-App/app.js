// Question bank built with JavaScript objects
var questionBank = [
    {
        id: 1,
        category: "objects",
        label: "JavaScript Objects",
        question: "How do you access the 'title' property of an object named 'course' using dot notation?",
        options: [
            "course[title]",
            "course.title",
            "course->title",
            "get(course, 'title')"
        ],
        answerIndex: 1,
        explanation: "Dot notation (object.property) reads a known property directly from an object."
    },
    {
        id: 2,
        category: "objects",
        label: "JavaScript Objects",
        question: "Which syntax creates a new object literal with 'name' and 'score' properties?",
        options: [
            "var student = [name: 'Ali', score: 90];",
            "var student = (name = 'Ali', score = 90);",
            "var student = { name: 'Ali', score: 90 };",
            "var student = new Object('Ali', 90);"
        ],
        answerIndex: 2,
        explanation: "Object literals use curly braces {} with key: value pairs separated by commas."
    },
    {
        id: 3,
        category: "objects",
        label: "JavaScript Objects",
        question: "Inside a method defined on an object, what does 'this' usually refer to when called as obj.greet()?",
        options: [
            "The global window object only",
            "The 'obj' object that owns the method",
            "The first argument passed to the method",
            "An empty array"
        ],
        answerIndex: 1,
        explanation: "When a method is called on an object, 'this' points to that object."
    },
    {
        id: 4,
        category: "objects",
        label: "JavaScript Objects",
        question: "How do you add a new property 'city' with value 'Karachi' to an existing object 'user'?",
        options: [
            "user.city = 'Karachi';",
            "addProperty(user, 'city', 'Karachi');",
            "user == { city: 'Karachi' };",
            "push.user('city', 'Karachi');"
        ],
        answerIndex: 0,
        explanation: "Assigning to user.city or user['city'] creates the property if it does not exist yet."
    },
    {
        id: 5,
        category: "dom",
        label: "DOM & Events",
        question: "Which method selects an HTML element by its unique 'id' attribute?",
        options: [
            "document.querySelectorAll('#box')",
            "document.getElementById('box')",
            "document.getElementsByClassName('box')",
            "document.findId('box')"
        ],
        answerIndex: 1,
        explanation: "document.getElementById('box') returns the element matching that ID."
    },
    {
        id: 6,
        category: "dom",
        label: "DOM & Events",
        question: "Which event fires when a user clicks a button?",
        options: [
            "onmouseover",
            "onchange",
            "onclick",
            "onload"
        ],
        answerIndex: 2,
        explanation: "onclick (or the 'click' event) runs when a user clicks an element."
    },
    {
        id: 7,
        category: "dom",
        label: "DOM & Events",
        question: "What does event.preventDefault() do on a form submit event?",
        options: [
            "Deletes all form input values",
            "Stops the browser's default page reload on submit",
            "Disables JavaScript on the page",
            "Closes the browser tab"
        ],
        answerIndex: 1,
        explanation: "event.preventDefault() cancels the default browser behavior, such as refreshing on form submission."
    },
    {
        id: 8,
        category: "dom",
        label: "DOM & Events",
        question: "Which property updates the plain text inside a paragraph or heading element?",
        options: [
            "element.value",
            "element.innerText",
            "element.href",
            "element.type"
        ],
        answerIndex: 1,
        explanation: "innerText (or textContent) sets or reads the visible text inside an HTML element."
    }
];

// Quiz state object
var quizState = {
    playerName: "",
    selectedSet: "all",
    activeQuestions: [],
    currentIndex: 0,
    userAnswers: []
};

function getFilteredQuestions(setKey) {
    switch (setKey) {
        case "objects":
        case "dom":
            var matched = [];
            for (var i = 0; i < questionBank.length; i++) {
                if (questionBank[i].category === setKey) {
                    matched.push(questionBank[i]);
                }
            }
            return matched;
        default:
            return questionBank.slice();
    }
}

function updateMetaPreview() {
    var setKey = document.getElementById("category-select").value;
    var list = getFilteredQuestions(setKey);
    document.getElementById("meta-total").innerText = list.length;
}

function showScreen(screenId) {
    var screens = document.querySelectorAll(".card");
    for (var i = 0; i < screens.length; i++) {
        screens[i].classList.remove("active");
    }
    document.getElementById(screenId).classList.add("active");
}

function startQuiz() {
    var nameVal = document.getElementById("player-name").value.trim();
    var setKey = document.getElementById("category-select").value;

    quizState.playerName = nameVal || "Player";
    quizState.selectedSet = setKey;
    quizState.activeQuestions = getFilteredQuestions(setKey);
    quizState.currentIndex = 0;
    quizState.userAnswers = [];

    for (var i = 0; i < quizState.activeQuestions.length; i++) {
        quizState.userAnswers.push(null);
    }

    showScreen("quiz-screen");
    renderQuestion();
}

function calculateScore() {
    var score = 0;
    for (var i = 0; i < quizState.activeQuestions.length; i++) {
        if (quizState.userAnswers[i] === quizState.activeQuestions[i].answerIndex) {
            score++;
        }
    }
    return score;
}

function renderQuestion() {
    var total = quizState.activeQuestions.length;
    var idx = quizState.currentIndex;
    var currentQ = quizState.activeQuestions[idx];
    var savedChoice = quizState.userAnswers[idx];

    document.getElementById("question-counter").innerText = "Question " + (idx + 1) + " of " + total;
    document.getElementById("live-score").innerText = "Score: " + calculateScore();

    var pct = ((idx + 1) / total) * 100;
    document.getElementById("progress-fill").style.width = pct + "%";

    document.getElementById("question-category").innerText = currentQ.label;
    document.getElementById("question-text").innerText = currentQ.question;

    var letters = ["A", "B", "C", "D"];
    var optionsEl = document.getElementById("options-list");
    optionsEl.innerHTML = "";

    for (var i = 0; i < currentQ.options.length; i++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";

        var letterSpan = document.createElement("span");
        letterSpan.className = "opt-letter";
        letterSpan.innerText = letters[i];

        var textSpan = document.createElement("span");
        textSpan.innerText = currentQ.options[i];

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);

        if (savedChoice !== null) {
            btn.disabled = true;
            if (i === currentQ.answerIndex) {
                btn.classList.add("correct");
            } else if (i === savedChoice && savedChoice !== currentQ.answerIndex) {
                btn.classList.add("wrong");
            }
        } else {
            (function (optionIdx) {
                btn.onclick = function () {
                    selectOption(optionIdx);
                };
            })(i);
        }

        optionsEl.appendChild(btn);
    }

    var feedbackBox = document.getElementById("feedback-box");
    if (savedChoice !== null) {
        showFeedback(savedChoice === currentQ.answerIndex, currentQ.explanation);
        document.getElementById("next-btn").disabled = false;
    } else {
        feedbackBox.style.display = "none";
        document.getElementById("next-btn").disabled = true;
    }

    document.getElementById("prev-btn").disabled = idx === 0;
    document.getElementById("next-btn").innerText = idx === total - 1 ? "See Results" : "Next Question";
}

function selectOption(chosenIdx) {
    var idx = quizState.currentIndex;
    if (quizState.userAnswers[idx] !== null) {
        return;
    }

    quizState.userAnswers[idx] = chosenIdx;
    var currentQ = quizState.activeQuestions[idx];
    var isCorrect = chosenIdx === currentQ.answerIndex;

    var optionButtons = document.querySelectorAll(".option-btn");
    for (var i = 0; i < optionButtons.length; i++) {
        optionButtons[i].disabled = true;
        if (i === currentQ.answerIndex) {
            optionButtons[i].classList.add("correct");
        } else if (i === chosenIdx) {
            optionButtons[i].classList.add("wrong");
        }
    }

    document.getElementById("live-score").innerText = "Score: " + calculateScore();
    showFeedback(isCorrect, currentQ.explanation);
    document.getElementById("next-btn").disabled = false;
}

function showFeedback(isCorrect, explanation) {
    var box = document.getElementById("feedback-box");
    var title = document.getElementById("feedback-title");
    var text = document.getElementById("feedback-text");

    box.style.display = "block";
    if (isCorrect) {
        box.style.borderLeftColor = "#34d399";
        title.style.color = "#34d399";
        title.innerText = "Correct!";
    } else {
        box.style.borderLeftColor = "#fb7185";
        title.style.color = "#fb7185";
        title.innerText = "Not Quite";
    }
    text.innerText = explanation;
}

function prevQuestion() {
    if (quizState.currentIndex > 0) {
        quizState.currentIndex--;
        renderQuestion();
    }
}

function nextQuestion() {
    if (quizState.currentIndex < quizState.activeQuestions.length - 1) {
        quizState.currentIndex++;
        renderQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    var total = quizState.activeQuestions.length;
    var score = calculateScore();
    var percent = total > 0 ? Math.round((score / total) * 100) : 0;

    document.getElementById("result-greeting").innerText = "Well done, " + quizState.playerName + "!";
    document.getElementById("final-score").innerText = score + " / " + total;
    document.getElementById("final-percent").innerText = percent + "%";

    var remark = "";
    if (percent >= 80) {
        remark = "Strong command of JavaScript objects and DOM interactions.";
    } else if (percent >= 50) {
        remark = "Solid progress! Review the missed items below to sharpen your recall.";
    } else {
        remark = "Good practice run—try another round and check each explanation.";
    }
    document.getElementById("result-remark").innerText = remark;

    var reviewEl = document.getElementById("review-list");
    reviewEl.innerHTML = "";

    for (var i = 0; i < quizState.activeQuestions.length; i++) {
        var q = quizState.activeQuestions[i];
        var picked = quizState.userAnswers[i];
        var ok = picked === q.answerIndex;

        var item = document.createElement("div");
        item.className = "review-item";

        var pickedText = picked !== null ? q.options[picked] : "No answer";
        var statusClass = ok ? "review-ok" : "review-bad";
        var statusLabel = ok ? "Correct" : "Incorrect";

        item.innerHTML =
            "<strong>" + (i + 1) + ". " + q.question + "</strong>" +
            "<span class='" + statusClass + "'>" + statusLabel + "</span> • Your answer: " + pickedText +
            (ok ? "" : " | Answer: " + q.options[q.answerIndex]);

        reviewEl.appendChild(item);
    }

    showScreen("result-screen");
}

function restartQuiz() {
    startQuiz();
}

function goHome() {
    showScreen("start-screen");
}

updateMetaPreview();