const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    result: document.getElementById('result-screen')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    restartBtn: document.getElementById('restart-btn'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    questionCounter: document.getElementById('question-counter'),
    scoreCounter: document.getElementById('score-counter'),
    progressBar: document.getElementById('progress-bar'),
    categoryBadge: document.getElementById('category-badge'),
    finalScore: document.getElementById('final-score'),
    feedbackMessage: document.getElementById('feedback-message')
};

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
const TOTAL_QUESTIONS = 10;
let acceptingAnswers = false;

// Decode HTML entities received from API
function decodeHTML(html) {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    screens[screenName].classList.remove('hidden');
    screens[screenName].classList.add('active');
}

async function fetchQuestions() {
    elements.startBtn.innerText = 'Loading...';
    elements.startBtn.disabled = true;
    
    try {
        const response = await fetch(`https://opentdb.com/api.php?amount=${TOTAL_QUESTIONS}&type=multiple`);
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        
        if (data.response_code !== 0) throw new Error('API returned no results');

        questions = data.results.map(q => {
            const formattedQuestion = {
                question: decodeHTML(q.question),
                category: decodeHTML(q.category),
                answers: [...q.incorrect_answers.map(a => decodeHTML(a))]
            };
            
            // Insert correct answer at a random position
            const randomIndex = Math.floor(Math.random() * 4);
            formattedQuestion.answers.splice(randomIndex, 0, decodeHTML(q.correct_answer));
            formattedQuestion.answerIndex = randomIndex;
            
            return formattedQuestion;
        });

        startGame();
    } catch (error) {
        console.error("Failed to fetch questions:", error);
        elements.startBtn.innerText = 'Error. Try Again';
        elements.startBtn.disabled = false;
        alert("Failed to load questions from the API. Please try again.");
    }
}

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    updateStatus();
    showScreen('game');
    loadQuestion();
    
    // Reset button state
    elements.startBtn.innerText = 'Start Game';
    elements.startBtn.disabled = false;
}

function loadQuestion() {
    const currentQ = questions[currentQuestionIndex];
    elements.questionText.innerText = currentQ.question;
    elements.categoryBadge.innerText = currentQ.category;
    
    elements.optionsContainer.innerHTML = '';
    
    currentQ.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.classList.add('glass-btn');
        btn.innerText = answer;
        btn.dataset.index = index;
        btn.addEventListener('click', selectAnswer);
        elements.optionsContainer.appendChild(btn);
    });
    
    acceptingAnswers = true;
}

function selectAnswer(e) {
    if (!acceptingAnswers) return;
    acceptingAnswers = false;

    const selectedBtn = e.target;
    const selectedIndex = parseInt(selectedBtn.dataset.index);
    const correctIndex = questions[currentQuestionIndex].answerIndex;

    const classToApply = selectedIndex === correctIndex ? 'correct' : 'wrong';

    if (classToApply === 'correct') {
        score++;
    }

    selectedBtn.classList.add(classToApply);
    
    // Show correct answer if wrong
    const buttons = elements.optionsContainer.querySelectorAll('button');
    buttons[correctIndex].classList.add('correct');

    updateStatus();

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < TOTAL_QUESTIONS) {
            loadQuestion();
            updateStatus(); // Update progress bar
        } else {
            endGame();
        }
    }, 1500);
}

function updateStatus() {
    elements.questionCounter.innerText = `Question ${currentQuestionIndex + 1}/${TOTAL_QUESTIONS}`;
    elements.scoreCounter.innerText = `Score: ${score}`;
    
    const progressPercent = ((currentQuestionIndex) / TOTAL_QUESTIONS) * 100;
    elements.progressBar.style.width = `${progressPercent}%`;
}

function endGame() {
    showScreen('result');
    elements.finalScore.innerText = score;
    elements.progressBar.style.width = `100%`;
    
    let feedback = "";
    if (score === TOTAL_QUESTIONS) feedback = "Flawless! You're a genius.";
    else if (score >= 7) feedback = "Great job!";
    else if (score >= 5) feedback = "Not bad, but room for improvement.";
    else feedback = "Better luck next time.";
    
    elements.feedbackMessage.innerText = feedback;
}

elements.startBtn.addEventListener('click', fetchQuestions);
elements.restartBtn.addEventListener('click', () => {
    showScreen('start');
});
