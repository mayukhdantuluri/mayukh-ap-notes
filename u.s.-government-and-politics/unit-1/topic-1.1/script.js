document.addEventListener("DOMContentLoaded", function () {
  // 1. Toggle AP Key Term Highlights
  const highlightBtn = document.getElementById("toggle-highlights-btn");
  const keyTerms = document.querySelectorAll(".key-term");
  let highlightsActive = false;

  if (highlightBtn) {
    highlightBtn.addEventListener("click", function () {
      highlightsActive = !highlightsActive;
      keyTerms.forEach(function (term) {
        if (highlightsActive) {
          term.classList.add("highlighted");
        } else {
          term.classList.remove("highlighted");
        }
      });
      highlightBtn.textContent = highlightsActive
        ? "Clear Key Term Highlights"
        : "Highlight AP Key Terms";
    });
  }

  // 2. AP Exam Quick-Check Quiz Logic
  const options = document.querySelectorAll(".quiz-option");
  const feedback = document.getElementById("quiz-feedback");

  options.forEach(function (button) {
    button.addEventListener("click", function () {
      options.forEach(function (btn) {
        btn.classList.remove("correct", "incorrect");
      });

      const isCorrect = button.getAttribute("data-correct") === "true";

      if (isCorrect) {
        button.classList.add("correct");
        feedback.style.color = "#1e7e34";
        feedback.textContent =
          "Correct! Under Locke's social contract theory and the Declaration of Independence, when a government violates unalienable rights, the people have the right and duty to alter or abolish it.";
      } else {
        button.classList.add("incorrect");
        feedback.style.color = "#bd2130";
        feedback.textContent =
          "Not quite. Review John Locke's social contract theory: A describes Thomas Hobbes, C predates Independence, and D describes direct democracy (which the Framers rejected).";
      }
    });
  });
});
