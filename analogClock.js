//
// Created on 17.11.2025
//
// Author: Kevin Alessandro
//


// analogClock.js
// Moves the hour, minute and second hands according to the current local time.

/**
 * Get the clock hand elements from the HTML document.
 * These class names are defined in the given HTML file.
 */
const hourHand = document.querySelector('.hour-hand');
const minuteHand = document.querySelector('.min-hand');
const secondHand = document.querySelector('.second-hand');

/**
 * Calculates the angles for all three hands
 * and applies them to the CSS transform property.
 */
function updateClock() {
  // Get the current local time (for example Europe/Zurich)
  const now = new Date();

  // Read the time parts from the Date object
  const seconds = now.getSeconds();   // values from 0 to 59
  const minutes = now.getMinutes();   // values from 0 to 59
  const hours = now.getHours();       // values from 0 to 23

  // Convert the time values into degrees (a full circle is 360°)

  // 60 seconds -> 360°  =>  1 second = 6°
  // We subtract 90° so that 0 seconds point to 12 o'clock instead of 3 o'clock.
  const secondsDegrees = seconds * 6 - 90;

  // 60 minutes -> 360°  =>  1 minute = 6°
  // We also add a small part of the seconds so that the minute hand moves smoothly,
  // and subtract 90° for the same reason as above.
  const minutesDegrees = minutes * 6 + seconds * 0.1 - 90;

  // 12 hours -> 360°  =>  1 hour = 30°
  // We add a part of the minutes so that the hour hand moves step by step
  // between the hour marks, and subtract 90° to start at the top.
  const hoursDegrees = (hours % 12) * 30 + minutes * 0.5 - 90;

  // Rotate each hand to its correct angle
  hourHand.style.transform = 'rotate(' + hoursDegrees + 'deg)';
  minuteHand.style.transform = 'rotate(' + minutesDegrees + 'deg)';
  secondHand.style.transform = 'rotate(' + secondsDegrees + 'deg)';
}

/**
 * Initializes the analog clock:
 * - sets the first position of the hands
 * - and updates the hands once every second.
 */
function initializeClock() {
  updateClock();                     // Set the initial hand positions
  setInterval(updateClock, 1000);    // Call updateClock() every 1000 ms
}

// Directly start the clock because the script is loaded after the HTML
initializeClock();
