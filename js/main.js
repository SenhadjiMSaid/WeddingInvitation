function startCountdown() {
  const weddingDate = new Date("2026-06-26T21:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;

    if (timeLeft < 0) {
      document.getElementById("countdown").innerHTML =
        "<h3>The celebration has begun!</h3>";
      return;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor(
      (timeLeft % (1000 * 60 * 60)) / (1000 * 60),
    );
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    let html =
      '<div class="countdown-container"><div class="countdown-kicker">Imad & Iman</div><h3>Counting Down to Forever</h3>';
    html += '<div class="countdown">';
    html +=
      '<div class="countdown-item">' +
      '<span class="countdown-number">' +
      days +
      '</span><span class="countdown-label">Days</span></div>';
    html +=
      '<div class="countdown-item">' +
      '<span class="countdown-number">' +
      hours +
      '</span><span class="countdown-label">Hours</span></div>';
    html +=
      '<div class="countdown-item">' +
      '<span class="countdown-number">' +
      minutes +
      '</span><span class="countdown-label">Minutes</span></div>';
    html +=
      '<div class="countdown-item">' +
      '<span class="countdown-number">' +
      seconds +
      '</span><span class="countdown-label">Seconds</span></div>';
    html += "</div><div class=\"countdown-date\">June 26, 2026 at 9:00 PM</div></div>";

    document.getElementById("countdown").innerHTML = html;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function startScheduleRoseScroll() {
  const section = document.querySelector(".ww-schedule-section");
  const rose = document.getElementById("schedule-rose");

  if (!section || !rose) {
    return;
  }

  const updateRosePosition = () => {
    const rect = section.getBoundingClientRect();
    const sectionHeight = section.offsetHeight;
    const viewportHeight = window.innerHeight;
    const travelDistance = Math.max(sectionHeight - 150, 0);
    const progress = Math.min(
      Math.max(
        (viewportHeight * 0.7 - rect.top) / (viewportHeight + sectionHeight),
        0,
      ),
      1,
    );

    rose.style.transform = `translate(-50%, -50%) translateY(${progress * travelDistance}px)`;
  };

  updateRosePosition();
  window.addEventListener("scroll", updateRosePosition, {
    passive: true,
  });
  window.addEventListener("resize", updateRosePosition);
}

function setupMusicPlayer() {
  const player = document.getElementById("player");
  const playButton = document.getElementById("music-play-button");

  if (!player || !playButton) {
    return;
  }

  const updateIcon = () => {
    playButton.classList.toggle("fa-pause", !player.paused);
    playButton.classList.toggle("fa-music", player.paused);
  };

  const playMusic = () => {
    const playAttempt = player.play();

    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => {
        updateIcon();
      });
    }
  };

  const toggleMusic = () => {
    if (player.paused) {
      playMusic();
    } else {
      player.pause();
    }

    updateIcon();
  };

  playButton.addEventListener("click", toggleMusic);
  playButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMusic();
    }
  });

  player.addEventListener("play", updateIcon);
  player.addEventListener("pause", updateIcon);

  playMusic();
  updateIcon();

  const startAfterFirstInteraction = (event) => {
    if (event.target === playButton) {
      return;
    }

    if (player.paused) {
      playMusic();
    }

    document.removeEventListener("click", startAfterFirstInteraction);
  };

  document.addEventListener("click", startAfterFirstInteraction);
}

function setupMobileEnvelope() {
  const home = document.getElementById("home");
  const envelope = document.getElementById("mobile-envelope");

  if (!home || !envelope) {
    return;
  }

  home.classList.add("envelope-ready");

  envelope.addEventListener("click", () => {
    if (home.classList.contains("envelope-opening")) {
      return;
    }

    home.classList.add("envelope-opening");

    window.setTimeout(() => {
      home.classList.add("envelope-opened");
    }, 850);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startCountdown);
  document.addEventListener("DOMContentLoaded", startScheduleRoseScroll);
  document.addEventListener("DOMContentLoaded", setupMusicPlayer);
  document.addEventListener("DOMContentLoaded", setupMobileEnvelope);
} else {
  startCountdown();
  startScheduleRoseScroll();
  setupMusicPlayer();
  setupMobileEnvelope();
}
