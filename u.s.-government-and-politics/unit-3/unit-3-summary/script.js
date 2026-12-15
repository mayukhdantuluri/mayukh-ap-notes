document.addEventListener("DOMContentLoaded", function () {
  // 1. Toggle AP Key Term Highlights
  const highlightBtn = document.getElementById("toggle-highlights-btn");
  const keyTerms = document.querySelectorAll(".key-term");
  let highlightsActive = false;

  if (highlightBtn) {
    highlightBtn.addEventListener("click", function () {
      highlightsActive = !highlightsActive;
      keyTerms.forEach(function (term) {
        term.classList.toggle("highlighted", highlightsActive);
      });
      highlightBtn.textContent = highlightsActive
        ? "Clear Key Term Highlights"
        : "Highlight AP Key Terms";
    });
  }

  // 2. Interactive 13-Question Unit 3 Practice Exam Handler
  const quizBoxes = document.querySelectorAll(".quiz-box.exam-item");
  const scoreDisplay = document.getElementById("unit-score");

  function updateUnitScore() {
    if (!scoreDisplay) return;
    const correctCount = document.querySelectorAll(
      ".quiz-box.exam-item .quiz-option.correct"
    ).length;
    scoreDisplay.textContent = correctCount;
  }

  quizBoxes.forEach(function (box) {
    const optionsContainer = box.querySelector(".quiz-options");
    const buttons = box.querySelectorAll(".quiz-option");
    const feedback = box.querySelector(".quiz-feedback");
    const explanation = optionsContainer
      ? optionsContainer.getAttribute("data-explanation")
      : "Correct!";

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (btn) {
          btn.classList.remove("correct", "incorrect");
        });

        const isCorrect = button.getAttribute("data-correct") === "true";

        if (isCorrect) {
          button.classList.add("correct");
          feedback.style.color = "#1e7e34";
          feedback.textContent = explanation;
        } else {
          button.classList.add("incorrect");
          feedback.style.color = "#bd2130";
          feedback.textContent =
            "Not quite—review the Unit 3 summary notes above and try another choice.";
        }

        updateUnitScore();
      });
    });
  });
});
