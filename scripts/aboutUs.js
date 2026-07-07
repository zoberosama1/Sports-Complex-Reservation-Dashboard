document
  .querySelector(".feedback-form form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const feedbackText = document.getElementById("feedback").value.trim();
    if (!feedbackText) return;

    let feedbacks = JSON.parse(localStorage.getItem("userFeedback")) || [];
    feedbacks.push(feedbackText);
    localStorage.setItem("userFeedback", JSON.stringify(feedbacks));

    alert("Feedback submitted successfully!");
    document.getElementById("feedback").value = ""; // Clear textarea
  });
function submitButtonLogin() {
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".submit-btn").forEach((button) => {
      button.addEventListener("click", function (event) {
        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if (isLoggedIn !== "true") {
          event.preventDefault(); // Stop default navigation
          alert("Log in to submit a feedback!");
          window.location.href = "login.html"; // Redirect to login page
        }
      });
    });
  });
}
submitButtonLogin();
