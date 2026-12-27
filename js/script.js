
(() => {
  "use strict";

  const intro = document.getElementById("intro");
  const envelope = document.querySelector(".envelope");
  const openButton = document.getElementById("openInvitation");
  const replayButton = document.getElementById("replayIntro");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // OPEN WEDDING INVITATION
  function openInvitation() {
    if (!intro || intro.classList.contains("is-hidden")) return;

    envelope?.classList.add("open");

    if (openButton) {
      openButton.disabled = true;
      openButton.textContent = "With love, Akshay & Roshi";
    }

    window.setTimeout(() => {
      intro.classList.add("is-hidden");
      document.body.classList.remove("locked");

      if (replayButton) {
        replayButton.style.display = "block";
      }

      document.getElementById("top")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth"
      });
    }, reducedMotion ? 50 : 1250);
  }

  document.body.classList.add("locked");

  openButton?.addEventListener("click", openInvitation);

  // REPLAY INVITATION
  replayButton?.addEventListener("click", () => {
    intro.classList.remove("is-hidden");
    envelope?.classList.remove("open");

    if (openButton) {
      openButton.disabled = false;
      openButton.innerHTML =
        'Open Invitation <span>✧</span>';
    }

    replayButton.style.display = "none";
    document.body.classList.add("locked");
  });

  // WEDDING COUNTDOWN
  // 31 January 2027, 3:00 PM IST

  const weddingDate = new Date(
    "2027-01-31T15:00:00+05:30"
  ).getTime();

  const countdownFields = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  function updateCountdown() {
    const remaining = Math.max(
      0,
      weddingDate - Date.now()
    );

    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor(remaining / 3600000) % 24,
      minutes: Math.floor(remaining / 60000) % 60,
      seconds: Math.floor(remaining / 1000) % 60
    };

    Object.entries(values).forEach(([key, value]) => {
      if (countdownFields[key]) {
        countdownFields[key].textContent =
          String(value).padStart(2, "0");
      }
    });
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // SCRATCH / REVEAL DATE CARD

  const scratchCard = document.getElementById("scratchCard");

  scratchCard?.addEventListener("click", () => {
    scratchCard.classList.add("revealed");

    scratchCard.setAttribute("aria-expanded", "true");

    const scratchText = document.getElementById("scratchText");
    const scratchHint = document.getElementById("scratchHint");
    const dateReveal = document.getElementById("dateReveal");

    if (scratchText) {
      scratchText.textContent = "31 · 01 · 2027";
    }

    if (scratchHint) {
      scratchHint.textContent = "Our special day";
    }

    if (dateReveal) {
      dateReveal.textContent =
        "Sunday, 31 January 2027 · Kundan Vatika, Mungaoli";
    }
  });

  // FLOATING FLOWER PETALS

  const petalLayer = document.querySelector(".petal-layer");

  if (petalLayer && !reducedMotion) {
    const symbols = ["✿", "❀", "✽"];

    for (let i = 0; i < 12; i += 1) {
      const petal = document.createElement("span");

      petal.className = "petal";
      petal.textContent = symbols[i % symbols.length];

      petal.style.left = `${Math.random() * 100}%`;

      petal.style.animationDuration =
        `${15 + Math.random() * 15}s`;

      petal.style.animationDelay =
        `${Math.random() * -25}s`;

      petal.style.fontSize =
        `${10 + Math.random() * 9}px`;

      petalLayer.appendChild(petal);
    }
  }

  // SCROLL REVEAL ANIMATIONS

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => {
      item.classList.add("visible");
    });
  }

  // BACKGROUND WEDDING MUSIC


  // BACKGROUND WEDDING MUSIC

  const music = document.getElementById("weddingMusic");
  const musicToggle = document.getElementById("musicToggle");

  let musicPlaying = false;

  const START_TIME = 50;
  const END_TIME = 167;

  function updateMusicButton(playing) {
    if (!musicToggle) return;

    musicToggle.classList.toggle("playing", playing);

    const label = musicToggle.querySelector(".music-label");

    if (label) {
      label.textContent = playing ? "Music on" : "Music off";
    }

    musicToggle.setAttribute(
      "aria-label",
      playing ? "Pause wedding music" : "Play wedding music"
    );
  }

  async function startWeddingMusic() {
    if (!music) return;

    try {
      music.currentTime = START_TIME;

      await music.play();

      musicPlaying = true;
      updateMusicButton(true);

    } catch (error) {
      musicPlaying = false;
      updateMusicButton(false);
      console.warn("Music playback failed:", error);
    }
  }

  // Start music when invitation opens
  openButton?.addEventListener("click", () => {
    if (!musicPlaying) {
      startWeddingMusic();
    }
  });

  // Stop music at 1:29
  music?.addEventListener("timeupdate", () => {
    if (music.currentTime >= END_TIME) {
      music.pause();
      music.currentTime = START_TIME;

      musicPlaying = false;
      updateMusicButton(false);
    }
  });

  // Music ON/OFF button
  musicToggle?.addEventListener("click", async () => {
    if (!music) return;

    if (musicPlaying) {
      music.pause();
      musicPlaying = false;
      updateMusicButton(false);
    } else {
      await startWeddingMusic();
    }
  });



  // PHOTO GALLERY LIGHTBOX

  const galleryButtons = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("lightboxClose");

  let activePhoto = 0;

  function showPhoto(index) {
    if (!galleryButtons.length || !lightboxImage) return;

    activePhoto =
      (index + galleryButtons.length) % galleryButtons.length;

    const button = galleryButtons[activePhoto];
    const image = button.querySelector("img");

    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = image.alt;
  }

  function openLightbox(index) {
    if (!lightbox) return;

    showPhoto(index);

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("locked");

    closeLightbox?.focus();
  }

  function hideLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("open");

    lightbox.setAttribute("aria-hidden", "true");

    if (lightboxImage) {
      lightboxImage.src = "";
    }

    if (intro?.classList.contains("is-hidden")) {
      document.body.classList.remove("locked");
    }
  }

  galleryButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  closeLightbox?.addEventListener("click", hideLightbox);

  document.getElementById("lightboxPrev")?.addEventListener(
    "click",
    () => showPhoto(activePhoto - 1)
  );

  document.getElementById("lightboxNext")?.addEventListener(
    "click",
    () => showPhoto(activePhoto + 1)
  );

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) {
      hideLightbox();
    }
  });

  // KEYBOARD CONTROLS FOR LIGHTBOX

  document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "Escape") {
      hideLightbox();
    }

    if (event.key === "ArrowLeft") {
      showPhoto(activePhoto - 1);
    }

    if (event.key === "ArrowRight") {
      showPhoto(activePhoto + 1);
    }
  });

})();
