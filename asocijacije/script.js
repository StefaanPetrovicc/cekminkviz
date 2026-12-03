// =========================================================================
// OVDE UBACI PUTANJE DO TVOJIH SLIKA (npr. "slike/desno.jpg" ili URL)
// =========================================================================
const SLIKA_DESNO = "./img/ceki.png";           // <-- Slika koja izlazi DESNO kad pogodiš (i na kraju)
const SLIKA_LEVO = "./img/stefankrade.jpg";             // <-- Slika koja izlazi LEVO kad promašiš
const SLIKA_PRODAVNICA = "./img/dragstor.webp"; // <-- Slika PRODAVNICE na sredini na kraju
// =========================================================================

const questions = [
    {
        question: "1. Gde je najjača prodavnica?",
        answers: ["cekmin", "čekmin"]
    },
    {
        question: "2. Odakle je Geri?",
        answers: ["pecenjevac", "pečenjevac", "pecenjevce", "pečenjevce"]
    },
    {
        question: "3. Gde je kafana Tomina priča?",
        answers: ["pecenjevac", "pečenjevac", "pecenjevce", "pečenjevce"]
    },
    {
        question: "4. Ko ima najbolju rakiju?",
        answers: ["cekmin", "čekmin"]
    },
    {
        question: "5. Gde su najgori ljudi?",
        answers: ["lipovica"]
    }
];

let currentQuestionIndex = 0;
let litersBaked = 0;
let litersStolen = 0;
let isProcessing = false;

const questionCounterEl = document.getElementById("question-counter");
const questionTextEl = document.getElementById("question-text");
const answerInputEl = document.getElementById("answer-input");
const submitBtn = document.getElementById("submit-btn");
const feedbackMsgEl = document.getElementById("feedback-msg");
const progressFillEl = document.getElementById("progress-fill");
const progressTextEl = document.getElementById("progress-text");
const quizBoxEl = document.getElementById("quiz-box");
const resultBoxEl = document.getElementById("result-box");
const finalSummaryEl = document.getElementById("final-summary");
const restartBtn = document.getElementById("restart-btn");

// Elementi za slike
const leftImageEl = document.getElementById("left-image");
const rightImageEl = document.getElementById("right-image");
const storeImageEl = document.getElementById("store-image");

// Postavljanje putanja slika
leftImageEl.src = SLIKA_LEVO;
rightImageEl.src = SLIKA_DESNO;
storeImageEl.src = SLIKA_PRODAVNICA;

function hideSideImages() {
    leftImageEl.classList.add("hidden");
    rightImageEl.classList.add("hidden");
}

function showRightImage() {
    leftImageEl.classList.add("hidden");
    // Reset animacije da bi ponovo odigrala
    rightImageEl.classList.remove("hidden");
    rightImageEl.style.animation = "none";
    rightImageEl.offsetHeight; 
    rightImageEl.style.animation = null;
}

function showLeftImage() {
    rightImageEl.classList.add("hidden");
    leftImageEl.classList.remove("hidden");
    leftImageEl.style.animation = "none";
    leftImageEl.offsetHeight;
    leftImageEl.style.animation = null;
}

function loadQuestion() {
    isProcessing = false;
    answerInputEl.value = "";
    answerInputEl.disabled = false;
    submitBtn.disabled = false;
    feedbackMsgEl.textContent = "";
    feedbackMsgEl.className = "";
    hideSideImages();

    const current = questions[currentQuestionIndex];
    questionCounterEl.textContent = `Pitanje ${currentQuestionIndex + 1} od ${questions.length}`;
    questionTextEl.textContent = current.question;
    answerInputEl.focus();
}

function updateProgress() {
    const percentage = (litersBaked / 50) * 100;
    progressFillEl.style.width = `${percentage}%`;
    progressTextEl.textContent = `${percentage}% (${litersBaked} / 50 L)`;
}

function checkAnswer() {
    if (isProcessing) return;

    const userAnswer = answerInputEl.value.trim().toLowerCase();
    if (userAnswer === "") {
        feedbackMsgEl.textContent = "Moraš prvo da upišeš neko selo!";
        feedbackMsgEl.className = "error";
        return;
    }

    const validAnswers = questions[currentQuestionIndex].answers;

    if (validAnswers.includes(userAnswer)) {
        // TAČAN ODGOVOR
        isProcessing = true;
        answerInputEl.disabled = true;
        submitBtn.disabled = true;

        litersBaked = Math.min(50, litersBaked + 10);
        updateProgress();
        showRightImage();

        feedbackMsgEl.textContent = `Tačno! Mateja je ispekao još 10 litara! Ukupno ispečeno: ${litersBaked} L.`;
        feedbackMsgEl.className = "success";

        setTimeout(() => {
            if (litersBaked >= 50) {
                // Ako je ispekao svih 50 litara, ide na kraj
                showResults();
            } else {
                // Ako još nema 50L (npr. jer je ranije grešio), prelazi na sledeće pitanje
                currentQuestionIndex++;
                if (currentQuestionIndex >= questions.length) {
                    currentQuestionIndex = 0; // Ako dođe do kraja pitanja a fali litraža, vrti dok ne ispeče 50L
                }
                loadQuestion();
            }
        }, 2000);

    } else {
        // POGREŠAN ODGOVOR (ostaje na istom pitanju!)
        showLeftImage();

        if (litersBaked > 0) {
            litersBaked = Math.max(0, litersBaked - 10);
            litersStolen += 10;
            updateProgress();
            feedbackMsgEl.textContent = `Netačno! Stefan je pokrao 10 litara rakije! Pokušaj ponovo isto pitanje. (Ostalo: ${litersBaked} L)`;
        } else {
            feedbackMsgEl.textContent = `Netačno! Čeki ima 0 litara rakije, Stefan nema više šta da ukrade! Pokušaj ponovo.`;
        }

        feedbackMsgEl.className = "error";
        answerInputEl.value = "";
        answerInputEl.focus();
    }
}

function showResults() {
    quizBoxEl.classList.add("hidden");
    resultBoxEl.classList.remove("hidden");

    // Na kraju se pojavljuje i prva slika sa desne strane pored prodavnice
    showRightImage();

    finalSummaryEl.innerHTML = `Čeki je uspešno ispekao svih <strong>50 litara</strong> rakije! (Stefan je tokom pečenja uspeo da ukrade ukupno ${litersStolen} L).`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    litersBaked = 0;
    litersStolen = 0;
    updateProgress();
    hideSideImages();
    resultBoxEl.classList.add("hidden");
    quizBoxEl.classList.remove("hidden");
    loadQuestion();
}

submitBtn.addEventListener("click", checkAnswer);

answerInputEl.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        checkAnswer();
    }
});

restartBtn.addEventListener("click", restartQuiz);

// Pokretanje prvog pitanja
loadQuestion();