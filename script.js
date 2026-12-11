
const $ = (selector) => document.querySelector(selector);

const form = $("#password-form");
const passwordInput = $("#password-input");
const passwordError = $("#password-error");
const lockScreen = $("#lock-screen");
const mainContent = $("#main-content");
const music = $("#bg-music");
const musicToggle = $("#music-toggle");

// Accepted secret passwords
const acceptedPasswords = ["0103", "103"];

// Unlock website and start music
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const enteredPassword = passwordInput.value.trim();

  if (!acceptedPasswords.includes(enteredPassword)) {
    passwordError.textContent = "Oops! That's not our secret code. Try again ❤️";
    passwordInput.value = "";
    passwordInput.focus();
    return;
  }

  passwordError.textContent = "";

  // Show the website
  lockScreen.hidden = true;
  mainContent.hidden = false;
  musicToggle.hidden = false;

  // Start the song immediately after successful unlock
  music.volume = 1;
  music.currentTime = 0;

  try {
    await music.play();
    musicToggle.textContent = "🎵 Pause";
  } catch (error) {
    console.log("Music playback failed:", error);
    musicToggle.textContent = "▶ Tap to Play";
  }

  startTimer();
});

// Music play/pause button
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = "🎵 Pause";
    } catch (error) {
      console.log("Unable to play music:", error);
    }
  } else {
    music.pause();
    musicToggle.textContent = "▶ Play";
  }
});

// Anniversary countdown
function startTimer() {
  const timerElement = $("#timer");

  // March 1, 2026 at midnight, Indian Standard Time
  const anniversaryDate = new Date("2026-03-01T00:00:00+05:30");

  function updateTimer() {
    const now = new Date();
    let difference = Math.abs(now - anniversaryDate);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    const direction = now >= anniversaryDate
      ? "Since our special day"
      : "Until our special day";

    timerElement.textContent =
      `${direction}: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
  }

  updateTimer();

  if (window.timerInterval) {
    clearInterval(window.timerInterval);
  }

  window.timerInterval = setInterval(updateTimer, 1000);
}

// Love coupons with persistent redemption
const coupons = document.querySelectorAll(".coupon");

coupons.forEach((coupon, index) => {
  const storageKey = `love-coupon-${index}`;

  if (localStorage.getItem(storageKey) === "redeemed") {
    coupon.classList.add("redeemed");
    coupon.textContent = "❤️ Redeemed!";
  }

  coupon.addEventListener("click", () => {
    if (localStorage.getItem(storageKey) === "redeemed") {
      $("#coupon-message").textContent =
        "You've already redeemed this coupon, my love! ❤️";
      return;
    }

    localStorage.setItem(storageKey, "redeemed");
    coupon.classList.add("redeemed");
    coupon.textContent = "❤️ Redeemed!";

    $("#coupon-message").textContent =
      `Your surprise: ${coupon.dataset.coupon} ❤️`;
  });
});

// Secret message
$("#secret-button").addEventListener("click", () => {
  const message = $("#secret-message");
  message.hidden = !message.hidden;

  $("#secret-button").textContent = message.hidden
    ? "One Last Surprise 💗"
    : "I Love You! ❤️";
});

// Photo lightbox
const lightbox = $("#lightbox");
const lightboxImage = $("#lightbox-image");

document.querySelectorAll(".photo").forEach((photo) => {
  photo.addEventListener("click", () => {
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightbox.hidden = false;
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
}

$("#close-lightbox").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
