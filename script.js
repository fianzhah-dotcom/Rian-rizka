// GANTI TANGGAL: ubah tanggal target countdown di bawah.
// Format disarankan: "YYYY-MM-DDTHH:mm:ss+07:00"
const weddingDate = new Date("2026-08-20T09:00:00+07:00").getTime();

const cover = document.getElementById("cover");
const openInvitation = document.getElementById("openInvitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const rsvpForm = document.getElementById("rsvpForm");
const formMessage = document.getElementById("formMessage");

function setCountdown() {
  const now = Date.now();
  const distance = Math.max(weddingDate - now, 0);
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;

  document.getElementById("days").textContent = String(Math.floor(distance / day)).padStart(2, "0");
  document.getElementById("hours").textContent = String(Math.floor((distance % day) / hour)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor((distance % hour) / minute)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.floor((distance % minute) / 1000)).padStart(2, "0");
}

function playMusic() {
  if (!music || !music.getAttribute("src")) return;
  music.play().then(() => {
    musicToggle.classList.add("is-playing");
    musicToggle.textContent = "Pause";
  }).catch(() => {
    musicToggle.textContent = "Music";
  });
}

openInvitation.addEventListener("click", () => {
  cover.classList.add("is-hidden");
  document.body.style.overflow = "auto";
  playMusic();
});

musicToggle.addEventListener("click", () => {
  if (!music || !music.getAttribute("src")) {
    musicToggle.textContent = "No Music";
    return;
  }

  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    musicToggle.classList.remove("is-playing");
    musicToggle.textContent = "Music";
  }
})

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(rsvpForm);
  const name = data.get("name");
  const attendance = data.get("attendance");

  formMessage.textContent = `Terima kasih, ${name}. Konfirmasi "${attendance}" sudah tercatat di browser ini.`;
  rsvpForm.reset();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));

setCountdown();
setInterval(setCountdown, 1000);

document.addEventListener("visibilitychange", () => {
  if (!music) return;

  if (document.hidden) {
    music.pause();
    musicToggle.classList.remove("is-playing");
    musicToggle.textContent = "Music";
  } else {
    playMusic();
  }
});

// =========================
// PHOTO MODAL
// =========================
const photoCards = document.querySelectorAll(".photo-card");
const photoModal = document.getElementById("photoModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalImg = document.getElementById("modalImg");
const modalClose = document.getElementById("modalClose");

function closeModal() {
  photoModal.classList.remove("show");
  document.body.classList.remove("modal-open");
}

photoCards.forEach(card => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalImg.src = card.dataset.img;
    photoModal.classList.add("show");
    document.body.classList.add("modal-open");
  });
});

photoModal.addEventListener("click", (e) => {
  if (e.target === photoModal) closeModal();
});

modalClose.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
