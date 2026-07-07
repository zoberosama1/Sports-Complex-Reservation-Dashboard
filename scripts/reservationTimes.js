import {
  updateCurrentUser,
  getCurrentUser,
  updateSystemReservations,
  getSysConfirmedReservations,
} from "./LoginUtility.js";

function generateDateSelect() {
  document.addEventListener("DOMContentLoaded", function () {
    const select = document.createElement("select");
    select.id = "reservation-day";

    const today = new Date();
    const dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    let daysAdded = 0;
    let i = 0;

    while (daysAdded < 7) {
      let futureDate = new Date();
      futureDate.setDate(today.getDate() + i);
      let dayIndex = futureDate.getDay(); // 0 (Sunday) to 6 (Saturday)

      if (dayIndex !== 0) {
        const option = document.createElement("option");
        const formattedDate = futureDate.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric", // Include year
        });

        option.value = formattedDate;
        option.textContent = `${dayNames[dayIndex]} ${formattedDate}`;
        select.appendChild(option);
        daysAdded++;
      }
      i++;
    }

    select.dataset.selectedDate = select.value;
    select.addEventListener("change", () => {
      select.dataset.selectedDate = select.value;
    });

    document.getElementById("choose-date").appendChild(select);
  });
}
generateDateSelect();

function generateTimeSlotHtml() {
  const activityDivs = document.querySelectorAll(".activity-js");

  activityDivs.forEach((activity) => {
    let html = "";
    let aChar = "0";
    for (let i = 9; i < 20; i++) {
      if (i === 10) aChar = "";

      if (i === 12) {
        html += `
          <div class="time-slot" id="break-time">
            <span class="break-time">Service Time</span>
          </div>`;
        i = 14;
      }

      // Check if it's the swimming section
      if (activity.id === "swimming-reserve") {
        html += `
          <div class="time-slot" data-startTime="${aChar}${i}:00">
            ${aChar}${i}:00 -- ${i + 1}:00 
            <span class="currnum"></span>
            <button class="add-btn">+</button>
          </div>`;
      } else {
        html += `
          <div class="time-slot" data-startTime="${aChar}${i}:00">
            ${aChar}${i}:00 -- ${i + 1}:00 
            <button class="add-btn">+</button>
          </div>`;
      }
    }

    // Append the generated HTML to the activity section
    activity.innerHTML += html;
  });
}
generateTimeSlotHtml();

function updateCurrCapacity() {
  document.addEventListener("DOMContentLoaded", function () {
    const timeSlots = document.querySelectorAll(".time-slot");
    timeSlots.forEach((timeSlot) => {
      if (
        timeSlot.parentElement.id === "swimming-reserve" &&
        timeSlot.id != "break-time"
      ) {
        const hour = timeSlot.dataset.starttime;
        const time = `${hour} - ${parseInt(hour) + 1}:00`;

        const sport = timeSlot.parentElement.querySelector("h2").textContent;
        const date =
          document.getElementById("reservation-day").dataset.selectedDate;
        const capacitySpan = timeSlot.querySelector(".currnum");
        capacitySpan.innerHTML = `Capacity: ${findCurrCapacity(
          sport,
          date,
          time
        )}/40`;
      }
    });
  });
}
updateCurrCapacity();

function findCurrCapacity(sport, date, hour) {
  let confirmedReservations = getSysConfirmedReservations();
  let currCapacityNum = 0;
  confirmedReservations.some((res) => {
    if (
      res.sportType === sport &&
      res.reserveDate === date &&
      res.reserveHour === hour
    ) {
      currCapacityNum++;
    } else {
    }
  });
  return currCapacityNum;
}

function saveAddedReservation() {
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".add-btn").forEach((button) => {
      button.addEventListener("click", function () {
        const timeSlot = this.parentElement.dataset.starttime;
        const activity =
          this.closest(".activity-js").querySelector("h2").textContent;
        const selectedDate =
          document.getElementById("reservation-day").dataset.selectedDate;

        if (!selectedDate) {
          alert("Please select a date first!");
          return;
        }
        const reservation = {
          id: Math.floor(100000 + Math.random() * 900000),
          sport: activity,
          date: selectedDate,
          time: `${timeSlot} - ${parseInt(timeSlot) + 1}:00`,
        };

        let unsetReservations = getCurrentUser().unsetReservations;

        let confirmedReservations = getCurrentUser().confirmedReservations;

        // Prevent duplicate reservations
        const exists1 = unsetReservations.some(
          (res) =>
            res.sport === reservation.sport &&
            res.date === reservation.date &&
            res.time === reservation.time
        );
        const exists2 = confirmedReservations.some(
          (res) =>
            res.sportType === reservation.sport &&
            res.reserveDate === reservation.date &&
            res.reserveHour === reservation.time
        );

        // check if it is football or tennis where an hour is reserved but only one person, unlike swimming where 40 people can reserve
        let sysConfirmedReservations = getSysConfirmedReservations();
        const exists3 =
          reservation.sport !== "🏊 Swimming" &&
          sysConfirmedReservations.some(
            (res) =>
              res.sportType === reservation.sport &&
              res.reserveDate === reservation.date &&
              res.reserveHour === reservation.time
          );

        if (exists1 || exists2) {
          alert("This reservation already exists!");
          return;
        }

        if (exists3) {
          alert("This Hour has already been taken");
          return;
        }

        // check if the capacity of the pool is full
        if (
          findCurrCapacity(
            reservation.sport,
            reservation.date,
            reservation.time
          ) >= 40
        ) {
          alert("the capacity of the pool is full");
          return;
        }

        // Ask for confirmation before adding
        const isConfirmed = confirm(
          `ADD THIS RESERVATION?\n\nSport: ${reservation.sport}\nDate: ${reservation.date}\nTime: ${reservation.time}`
        );

        if (isConfirmed) {
          unsetReservations.push(reservation);
          updateCurrentUser({ unsetReservations: unsetReservations });
          alert("Reservation added! Go to the cart page to confirm.");
        }
      });
    });
  });
}

saveAddedReservation();
