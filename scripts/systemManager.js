document.addEventListener("DOMContentLoaded", () => {
  displayReservations();
  displayFeedback();

  // Logout functionality
  document.getElementById("logout-btn").addEventListener("click", () => {
    const isConfirmed = confirm("Sign Out?");
    if (isConfirmed) {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("currentUser"); // Remove user info
      window.location.href = "login.html"; // Redirect to main page
    }
  });
});

function displayReservations() {
  const reservationsTable = document.getElementById("reservations-table");
  const systemReservations =
    JSON.parse(localStorage.getItem("systemReservations")) || [];

  if (systemReservations.length === 0) {
    reservationsTable.innerHTML =
      "<tr><td colspan='4'>No reservations found.</td></tr>";
    return;
  }

  systemReservations.forEach((reservation) => {
    let row = `<tr>
            <td>${reservation.sportType}</td>
            <td>${reservation.reserveDate}</td>
            <td>${reservation.reserveHour}</td>
            <td>${reservation.reservedBy}</td>
        </tr>`;
    reservationsTable.innerHTML += row;
  });
}

function displayFeedback() {
  const feedbackList = document.getElementById("feedback-list");
  const feedbacks = JSON.parse(localStorage.getItem("userFeedback")) || [];

  if (feedbacks.length === 0) {
    feedbackList.innerHTML = "<li>No feedback submitted yet.</li>";
    return;
  }

  feedbacks.forEach((feedback) => {
    let listItem = `<li>${feedback}</li>`;
    feedbackList.innerHTML += listItem;
  });
}
