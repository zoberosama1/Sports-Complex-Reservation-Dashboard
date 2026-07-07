import {
  updateCurrentUser,
  getCurrentUser,
  updateSystemReservations,
} from "./LoginUtility.js";

// This function generates the HTML for made reservations
function generateReserveData(sportType, reserveDate, reserveHour, id) {
  const tableElement = document.querySelector(".cart-table-body-js");

  // Remove the "no reservations have been made" row if it exists
  const noReservationsRow = tableElement.querySelector("tr:first-child");
  if (noReservationsRow && noReservationsRow.cells.length === 1) {
    noReservationsRow.remove();
  }

  // Create a new row
  const row = document.createElement("tr");
  row.classList.add("table-row-data");
  row.innerHTML = `
        <td>${sportType}</td>
        <td>${reserveDate}</td>
        <td>${reserveHour}</td>
        <td>
          <button class="confirm-btn">✅ Confirm</button>
          <button class="delete-btn">🗑 Delete</button>
        </td>
      `;

  tableElement.appendChild(row);

  // Add event listener for confirmation
  row.querySelector(".confirm-btn").addEventListener("click", function () {
    confirmReservation(row, sportType, reserveDate, reserveHour, id);
  });

  // Add event listener to the delete button
  row.querySelector(".delete-btn").addEventListener("click", function () {
    deleteReservation(id);
    row.remove();
    checkEmptyTable();
  });
}

// Function to confirm a reservation
function confirmReservation(row, sportType, reserveDate, reserveHour, id) {
  // Define fees for each sport
  const sportFees = {
    "⚽ Football": 1800,
    "🏊 Swimming": 500,
    "🎾 Tennis": 300,
  };

  const reservationFee = sportFees[sportType] || 0;

  // Get current balance
  let balance = getCurrentUser().balance;

  // Check if balance is enough
  if (balance < reservationFee) {
    alert("Insufficient balance! Please deposit more funds.");
    return;
  }

  // Deduct the fee from balance
  balance -= reservationFee;
  updateCurrentUser({ balance: balance });
  // Remove from localStorage
  deleteReservation(id);

  // Remove the row old style (before confirmation)
  row.remove();
  checkEmptyTable();

  // Store confirmed reservation in localStorage
  let confirmedReservations = getCurrentUser().confirmedReservations;
  const reservedBy = getCurrentUser().username;
  confirmedReservations.push({
    sportType,
    reserveDate,
    reserveHour,
    id,
  });
  updateCurrentUser({ confirmedReservations: confirmedReservations });
  updateSystemReservations({
    sportType,
    reserveDate,
    reserveHour,
    id,
    reservedBy,
  });

  // Create a confirmed reservation row
  const confirmedRow = document.createElement("tr");
  confirmedRow.innerHTML = `
        <td>${sportType}</td>
        <td>${reserveDate}</td>
        <td>${reserveHour}</td>
        <td><span id="confirmed-data">✅ Confirmed</span></td>
      `;

  // Append confirmed row to the bottom of the table
  document.querySelector(".cart-table-body-js").appendChild(confirmedRow);
}

// Function to load confirmed reservations when the page loads
function loadConfirmedReservations() {
  let confirmedReservations = getCurrentUser().confirmedReservations;

  confirmedReservations.forEach(({ sportType, reserveDate, reserveHour }) => {
    const confirmedRow = document.createElement("tr");
    confirmedRow.innerHTML = `
          <td>${sportType}</td>
          <td>${reserveDate}</td>
          <td>${reserveHour}</td>
          <td><span> <i>✅ Confirmed</i></td>
        `;
    document.querySelector(".cart-table-body-js").appendChild(confirmedRow);
  });
}

// Call this function when the page loads

// Function to delete reservation from localStorage
function deleteReservation(id) {
  let unsetReservations = getCurrentUser().unsetReservations;

  // Filter out the reservation that matches the one being deleted
  unsetReservations = unsetReservations.filter((res) => !(res.id === id));

  // Update localStorage
  updateCurrentUser({ unsetReservations: unsetReservations });
}

// Function to check if the table is empty and restore "no reservations" row
function checkEmptyTable() {
  const tableElement = document.querySelector(".cart-table-body-js");
  if (tableElement.children.length === 0) {
    tableElement.innerHTML = `<tr><td colspan="4">no reservations have been made</td></tr>`;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const unsetReservations = getCurrentUser().unsetReservations;
  unsetReservations.forEach((reservation) => {
    generateReserveData(
      reservation.sport,
      reservation.date,
      reservation.time,
      reservation.id
    );
  });
  loadConfirmedReservations();
});

console.log(getCurrentUser());
