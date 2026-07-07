import { displayLoginLogout, showAfterLoginElement } from "./index.js";

function updateCurrentUser(updatedData) {
  // keep in mind updated data is an object
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (!currentUser) return; // No user logged in

  // Update the `currentUser` object with new data
  Object.assign(currentUser, updatedData);
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  // Find the user in `users` array and update it
  users = users.map((user) =>
    user.email === currentUser.email ? currentUser : user
  );

  // Save the updated users array back to localStorage
  localStorage.setItem("users", JSON.stringify(users));
}

function getCurrentUser() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  return currentUser;
}

function updateSystemReservations(confirmedReservation) {
  // Retrieve existing reservations or initialize an empty array
  let sysReservations =
    JSON.parse(localStorage.getItem("systemReservations")) || [];

  // Add the new reservation
  sysReservations.push(confirmedReservation);

  // Save back to localStorage
  localStorage.setItem("systemReservations", JSON.stringify(sysReservations));
}

function getSysConfirmedReservations() {
  const sysReservations =
    JSON.parse(localStorage.getItem("systemReservations")) || [];
  return sysReservations;
}

export {
  updateCurrentUser,
  getCurrentUser,
  updateSystemReservations,
  getSysConfirmedReservations,
};
