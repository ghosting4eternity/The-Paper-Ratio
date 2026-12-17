
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


/* =========================================
   THE PAPER RATIO — A-SERIES EXPERIMENT
========================================= */

const paperSizes = [
    {
        name: "A0",
        width: 841,
        height: 1189,
        area: "approximately 1 m²",
        note: "A0 is the starting point. Its area is approximately one square metre."
    },
    {
        name: "A1",
        width: 594,
        height: 841,
        area: "approximately 0.5 m²",
        note: "One fold gives us A1. The area is now half of A0."
    },
    {
        name: "A2",
        width: 420,
        height: 594,
        area: "approximately 0.25 m²",
        note: "Another fold gives us A2. Notice that the proportions remain unchanged."
    },
    {
        name: "A3",
        width: 297,
        height: 420,
        area: "approximately 0.125 m²",
        note: "A3 is half the area of A2, but it keeps the same shape."
    },
    {
        name: "A4",
        width: 210,
        height: 297,
        area: "approximately 0.0625 m²",
        note: "And here we are: A4. Four successive halvings from the original A0 sheet."
    }
];

let currentSize = 0;

const paperName = document.getElementById("paperName");
const paperDimensions = document.getElementById("paperDimensions");
const paperArea = document.getElementById("paperArea");
const paperSheet = document.getElementById("paperSheet");
const paperSheetLabel = document.getElementById("paperSheetLabel");
const previousButton = document.getElementById("previousSize");
const nextButton = document.getElementById("nextSize");
const foldCounter = document.getElementById("foldCounter");
const experimentNote = document.getElementById("experimentNote");
const progressItems = document.querySelectorAll("#sizeProgress span");

function updateExperiment() {
    const size = paperSizes[currentSize];

    // Update sheet information
    paperName.textContent = size.name;
    paperDimensions.textContent =
        `${size.width} × ${size.height} mm`;
    paperArea.textContent = `Area: ${size.area}`;

    // Scale the paper visually according to its actual dimensions
    const displayWidth = 260 * (size.width / 841);

    paperSheet.style.width = `${displayWidth}px`;
    paperSheet.style.aspectRatio = `${size.width} / ${size.height}`;

    paperSheetLabel.textContent = size.name;

    // Update controls
    previousButton.disabled = currentSize === 0;
    nextButton.disabled = currentSize === paperSizes.length - 1;

    foldCounter.textContent = `${currentSize} / 4 folds`;

    // Update explanation
    experimentNote.textContent = size.note;

    // Update progress indicators
    progressItems.forEach((item, index) => {
        item.classList.toggle("active", index === currentSize);
    });
}

nextButton.addEventListener("click", () => {
    if (currentSize < paperSizes.length - 1) {
        currentSize++;
        updateExperiment();
    }
});

previousButton.addEventListener("click", () => {
    if (currentSize > 0) {
        currentSize--;
        updateExperiment();
    }
});

// Initialise the experiment
updateExperiment();


/* =========================================
   STAGE 3 — INTERACTIVE √2 EXPLORER
========================================= */

const ratioSlider = document.getElementById("ratioSlider");

if (ratioSlider) {
    const ratioValue = document.getElementById("ratioValue");
    const ratioDifference = document.getElementById("ratioDifference");
    const ratioMessage = document.getElementById("ratioMessage");
    const ratioPaper = document.getElementById("ratioPaper");

    const sqrtTwo = Math.sqrt(2);

    function updateRatio() {
        const ratio = Number(ratioSlider.value);
        const difference = Math.abs(ratio - sqrtTwo);

        ratioValue.textContent = ratio.toFixed(3);
        ratioDifference.textContent = difference.toFixed(6);

        // Keep the short side fixed and adjust the long side.
        ratioPaper.style.aspectRatio = `1 / ${ratio}`;
        
        if (difference < 0.001) {
            ratioMessage.textContent =
                "Almost exactly the A-series ratio!";
        } else if (ratio < sqrtTwo) {
            ratioMessage.textContent =
                "This rectangle is proportionally shorter than A-series paper.";
        } else {
            ratioMessage.textContent =
                "This rectangle is proportionally longer than A-series paper.";
        }
    }

    ratioSlider.addEventListener("input", updateRatio);

    updateRatio();
}


/* =========================================
   STAGE 5 — PAPER SIZE CALCULATOR
========================================= */

const paperSizeSelect = document.getElementById("paperSizeSelect");

if (paperSizeSelect) {

    const calculatorPaper = document.getElementById("calculatorPaper");
    const calculatorPaperLabel = document.getElementById("calculatorPaperLabel");

    const calculatorName = document.getElementById("calculatorName");
    const calculatorDimensions = document.getElementById("calculatorDimensions");
    const calculatorArea = document.getElementById("calculatorArea");
    const calculatorRatio = document.getElementById("calculatorRatio");
    const calculatorNext = document.getElementById("calculatorNext");
    const calculatorNote = document.getElementById("calculatorNote");

    const portraitButton = document.getElementById("portraitButton");
    const landscapeButton = document.getElementById("landscapeButton");

    const calculatorSizes = [
        { name: "A0", width: 841, height: 1189 },
        { name: "A1", width: 594, height: 841 },
        { name: "A2", width: 420, height: 594 },
        { name: "A3", width: 297, height: 420 },
        { name: "A4", width: 210, height: 297 }
    ];

    const calculatorNotes = [
        "A0 is the largest A-series sheet, with an area of approximately one square metre.",
        "A1 is often used for posters and technical drawings.",
        "A2 is useful for artwork, posters and presentations.",
        "A3 provides extra space for diagrams and layouts.",
        "A4 is widely used for documents, notebooks and everyday printing."
    ];

    let orientation = "portrait";

    function updateCalculator() {

        const index = Number(paperSizeSelect.value);
        const paper = calculatorSizes[index];

        const width = orientation === "portrait"
            ? paper.width
            : paper.height;

        const height = orientation === "portrait"
            ? paper.height
            : paper.width;

        const area = (paper.width * paper.height) / 1000000;
        const ratio = paper.height / paper.width;

        // Update paper information

        calculatorName.textContent = paper.name;
        calculatorPaperLabel.textContent = paper.name;

        calculatorDimensions.textContent =
            `${width} × ${height} mm`;

        calculatorArea.textContent =
            `${area.toFixed(5)} m²`;

        calculatorRatio.textContent =
            orientation === "portrait"
                ? `1 : ${ratio.toFixed(4)}`
                : `${ratio.toFixed(4)} : 1`;

        calculatorNext.textContent =
            index === 4 ? "A5 (outside this calculator)" : `A${index + 1}`;

        calculatorNote.textContent = calculatorNotes[index];

        // Update paper preview

        calculatorPaper.style.aspectRatio = `${width} / ${height}`;

        // Update orientation buttons

        portraitButton.classList.toggle(
            "orientation-active",
            orientation === "portrait"
        );

        landscapeButton.classList.toggle(
            "orientation-active",
            orientation === "landscape"
        );
    }

    // Paper selection

    paperSizeSelect.addEventListener("change", updateCalculator);

    // Portrait mode

    portraitButton.addEventListener("click", () => {
        orientation = "portrait";
        updateCalculator();
    });

    // Landscape mode

    landscapeButton.addEventListener("click", () => {
        orientation = "landscape";
        updateCalculator();
    });

    // Initial display

    updateCalculator();
}


/* =========================================
   STAGE 6 — THE PAPER RATIO CHALLENGE
========================================= */

const quizBoard = document.getElementById("quizBoard");

if (quizBoard) {

    const questions = [
        {
            category: "THE BASICS",
            question: "What does the A in A4 represent?",
            options: [
                "A special paper colour",
                "The A-series paper format",
                "An alphabetical ranking",
                "A printing machine"
            ],
            answer: 1,
            explanation: "A4 belongs to the A-series of the ISO 216 paper-size standard."
        },
        {
            category: "THE DIMENSIONS",
            question: "What are the standard dimensions of A4 paper?",
            options: [
                "210 × 297 mm",
                "200 × 300 mm",
                "297 × 420 mm",
                "148 × 210 mm"
            ],
            answer: 0,
            explanation: "A4 measures 210 mm × 297 mm."
        },
        {
            category: "THE MATHEMATICS",
            question: "What is the ideal aspect ratio of A-series paper?",
            options: [
                "1 : 1",
                "1 : 1.5",
                "1 : √2",
                "1 : 2"
            ],
            answer: 2,
            explanation: "The long side is √2 times the short side."
        },
        {
            category: "THE EXPERIMENT",
            question: "What happens when you halve an A4 sheet parallel to its shorter side?",
            options: [
                "You get A5",
                "You get A3",
                "The aspect ratio changes",
                "The paper doubles in area"
            ],
            answer: 0,
            explanation: "Halving A4 produces A5, preserving the same ideal aspect ratio."
        },
        {
            category: "THE HISTORY",
            question: "Which country introduced the DIN 476 paper standard in 1922?",
            options: [
                "France",
                "Japan",
                "Germany",
                "United Kingdom"
            ],
            answer: 2,
            explanation: "Germany introduced DIN 476 in 1922. ISO 216 followed in 1975."
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionCounter = document.getElementById("questionCounter");
    const scoreCounter = document.getElementById("scoreCounter");
    const quizProgressBar = document.getElementById("quizProgressBar");

    const quizQuestion = document.getElementById("quizQuestion");
    const quizCategory = document.querySelector(".quiz-category");
    const quizOptions = document.getElementById("quizOptions");
    const quizFeedback = document.getElementById("quizFeedback");

    const quizNextButton = document.getElementById("quizNextButton");
    const quizContent = document.getElementById("quizContent");

    const quizResult = document.getElementById("quizResult");
    const quizFinalScore = document.getElementById("quizFinalScore");
    const quizFinalMessage = document.getElementById("quizFinalMessage");
    const quizRestartButton = document.getElementById("quizRestartButton");

    function showQuestion() {

        answered = false;

        const question = questions[currentQuestion];

        questionCounter.textContent =
            `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / 05`;

        scoreCounter.textContent = `SCORE: ${score}`;

        quizProgressBar.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        quizCategory.textContent = question.category;
        quizQuestion.textContent = question.question;

        quizOptions.innerHTML = "";
        quizFeedback.textContent = "";

        quizNextButton.disabled = true;

        question.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-option";
            button.textContent = option;

            button.addEventListener("click", () => {
                selectAnswer(index);
            });

            quizOptions.appendChild(button);
        });

        quizNextButton.textContent =
            currentQuestion === questions.length - 1
                ? "See my result →"
                : "Next question →";
    }

    function selectAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const question = questions[currentQuestion];
        const options = quizOptions.querySelectorAll(".quiz-option");

        options.forEach((button, index) => {

            button.disabled = true;

            if (index === question.answer) {
                button.classList.add("correct");
            }

            if (index === selectedIndex && index !== question.answer) {
                button.classList.add("incorrect");
            }
        });

        if (selectedIndex === question.answer) {
            score++;

            quizFeedback.textContent =
                `Correct! ${question.explanation}`;
        } else {
            quizFeedback.textContent =
                `Not quite. ${question.explanation}`;
        }

        scoreCounter.textContent = `SCORE: ${score}`;

        quizNextButton.disabled = false;
    }

    function showResult() {

        quizContent.hidden = true;
        quizResult.hidden = false;

        quizFinalScore.textContent = `${score} / ${questions.length}`;

        if (score === 5) {
            quizFinalMessage.textContent =
                "Perfect score! You've mastered the paper ratio.";
        } else if (score >= 3) {
            quizFinalMessage.textContent =
                "Nicely done! You understand most of the mystery.";
        } else {
            quizFinalMessage.textContent =
                "Every discovery begins with a question. Give it another try!";
        }

        questionCounter.textContent = "CHALLENGE COMPLETED";
        scoreCounter.textContent = `FINAL SCORE: ${score}`;
        quizProgressBar.style.width = "100%";
    }

    quizNextButton.addEventListener("click", () => {

        if (!answered) return;

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });

    quizRestartButton.addEventListener("click", () => {

        currentQuestion = 0;
        score = 0;
        answered = false;

        quizResult.hidden = true;
        quizContent.hidden = false;

        showQuestion();
    });

    showQuestion();
}


/* =========================================
   STAGE 7 — NAVIGATION AND FINAL POLISH
========================================= */

(() => {
    const progressBar = document.getElementById("readingProgress");
    const backToTop = document.getElementById("backToTop");
    const navMenu = document.getElementById("navMenu");

    const navigationLinks = navMenu
        ? [...navMenu.querySelectorAll('a[href^="#"]')]
        : [];

    const sections = navigationLinks
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    // Reading progress and back-to-top visibility

    function updateScrollUI() {
        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }

        if (backToTop) {
            backToTop.classList.toggle(
                "visible",
                window.scrollY > 450
            );
        }
    }

    window.addEventListener("scroll", updateScrollUI, {
        passive: true
    });

    updateScrollUI();

    // Back to top

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Active navigation link

    if ("IntersectionObserver" in window && sections.length) {
        const observer = new IntersectionObserver(entries => {
            const visibleSections = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) =>
                    b.intersectionRatio - a.intersectionRatio
                );

            if (!visibleSections.length) return;

            const activeId = visibleSections[0].target.id;

            navigationLinks.forEach(link => {
                const isActive =
                    link.getAttribute("href") === `#${activeId}`;

                link.classList.toggle("active", isActive);

                if (isActive) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }, {
            rootMargin: "-15% 0px -60% 0px",
            threshold: [0, 0.2, 0.5, 0.8]
        });

        sections.forEach(section => observer.observe(section));
    }

    // Close the mobile menu when a navigation link is selected

    navigationLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (
                navMenu &&
                window.innerWidth <= 768 &&
                navMenu.classList.contains("active")
            ) {
                navMenu.classList.remove("active");

                const menuToggle = document.getElementById("menuToggle");

                if (menuToggle) {
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            }
        });
    });

})();
