import { updateCurrentUser, getCurrentUser } from "./LoginUtility.js";
// this function is responsible of loading the profile picture chosen by the user
function profilePicLoad() {
  document
    .getElementById("profile-pic")
    .addEventListener("change", function (event) {
      const file = event.target.files[0];
      const profileImage = document.getElementById("profile-image");
      const fallbackText = document.getElementById("fallback-text");

      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          profileImage.src = e.target.result;
          profileImage.style.display = "block";
          fallbackText.style.display = "none";
        };
        reader.readAsDataURL(file);
      }
    });
}
profilePicLoad();

// this function display the balance, and call the showDeposit input function when user want to deposit
function displayBalance() {
  document.addEventListener("DOMContentLoaded", function () {
    const balanceElement = document.getElementById("balance");
    let balance = getCurrentUser().balance;
    balanceElement.textContent = balance.toFixed(2); // Show balance with 2 decimal places

    document
      .getElementById("add-deposit-btn")
      .addEventListener("click", function () {
        showDepositInput();
      });
  });
}
displayBalance();

function displayUserInfo() {
  const user = getCurrentUser();
  document.querySelector(".user-name-p").innerHTML = user.username;
  document.querySelector(".user-email-p").innerHTML = user.email;
}
displayUserInfo();

function showDepositInput() {
  const walletDiv = document.querySelector(".wallet");

  // Check if input already exists
  if (document.querySelector(".enter-amount-container")) return;

  const amountDiv = document.createElement("div");
  amountDiv.classList.add("enter-amount-container");
  amountDiv.innerHTML = `
      <input id="amount-input" type="number" placeholder="Enter deposit" />
      <button id="confirm-amount-btn">Confirm</button>
    `;

  walletDiv.appendChild(amountDiv);

  // Add event listener for confirmation
  document
    .getElementById("confirm-amount-btn")
    .addEventListener("click", function () {
      updateBalance();
    });

  // just for better UI do the same thing when Enter is pressed
  document
    .getElementById("amount-input")
    .addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        updateBalance();
      }
    });
}

function updateBalance() {
  const inputElement = document.getElementById("amount-input");
  const balanceElement = document.getElementById("balance");
  let balance = getCurrentUser().balance;
  let amount = parseFloat(inputElement.value);

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a valid amount.");
    return;
  }

  balance += amount;
  updateCurrentUser({ balance: balance });
  balanceElement.textContent = balance.toFixed(2); // Update UI with new balance

  // Remove input field after confirming
  document.querySelector(".enter-amount-container").remove();
}
