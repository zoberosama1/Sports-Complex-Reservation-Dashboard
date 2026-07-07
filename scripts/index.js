// Handle Logout
function displayLoginLogout() {
  document
    .querySelector(".login-logout")
    .addEventListener("click", function () {
      const isLoggedIn = localStorage.getItem("isLoggedIn"); // Get latest status
      if (isLoggedIn === "true") {
        const isConfirmed = confirm("Sign Out?");
        if (isConfirmed) {
          localStorage.removeItem("isLoggedIn");
          localStorage.removeItem("currentUser"); // Remove user info
          window.location.href = "login.html"; // Redirect to main page
          //window.location.reload();
        }
      }
    });
}

function showAfterLoginElement() {
  document.addEventListener("DOMContentLoaded", function () {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      document.querySelectorAll(".show-after-login").forEach((el) => {
        el.style.display = "block"; // Show elements after login
      });
      const loginLogoutLink = document.querySelector(".login-logout-link");
      loginLogoutLink.textContent = "Logout";
      displayLoginLogout();
      loginLogoutLink.parentElement.href = "#"; // Prevent navigating to login page
    } else {
      document.querySelectorAll(".show-after-login").forEach((el) => {
        el.style.display = "none"; // Hide if not logged in
      });
    }

    // Attach logout event listener regardless of login state
  });
}
showAfterLoginElement();

function reserveButtonLogin() {
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".reserve-btn").forEach((button) => {
      button.addEventListener("click", function (event) {
        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if (isLoggedIn !== "true") {
          event.preventDefault(); // Stop default navigation
          alert("You must log in to make a reservation!");
          window.location.href = "login.html"; // Redirect to login page
        }
      });
    });
  });
}
reserveButtonLogin();

export { displayLoginLogout, showAfterLoginElement };
