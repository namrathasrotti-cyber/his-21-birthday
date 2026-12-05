// ======================================
// 💗 PREM'S BIRTHDAY SURPRISE WEBSITE
// ======================================


// 1. PASSWORD PROTECTION

const correctPassword = "prem21";

function unlockWebsite() {
  const enteredPassword =
    document.getElementById("passwordInput").value;

  const errorMessage =
    document.getElementById("errorMessage");

  if (enteredPassword === correctPassword) {
    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("mainWebsite").classList.remove("hidden");

    startCountdown();
  } else {
    errorMessage.textContent =
      "Oops! That's not our secret password. Try again ❤️";
  }
}

const unlockForm = document.getElementById("unlockForm");
unlockForm.addEventListener("submit", event => {
  event.preventDefault();
  unlockWebsite();
});


// ======================================
// 2. BIRTHDAY COUNTDOWN 🎂
// ======================================

function startCountdown() {
  function updateCountdown() {
    const now = new Date();

    // Next January 22 at midnight
    let birthday = new Date(now.getFullYear(), 0, 22);

    if (now >= birthday) {
      birthday = new Date(now.getFullYear() + 1, 0, 22);
    }

    const difference = birthday - now;

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
      String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(seconds).padStart(2, "0");
  }

  updateCountdown();

  if (!window.countdownInterval) {
    window.countdownInterval =
      setInterval(updateCountdown, 1000);
  }
}


// ======================================
// 3. BACKGROUND MUSIC 🎵
// ======================================

let birthdayAudioContext = null;
let birthdayTimer = null;
let birthdayPlaying = false;
const activeBirthdayNotes = new Set();

const birthdayMelody = [
  [523.25, 0.35], [523.25, 0.18], [587.33, 0.55], [523.25, 0.55], [698.46, 0.55], [659.25, 1.1],
  [523.25, 0.35], [523.25, 0.18], [587.33, 0.55], [523.25, 0.55], [783.99, 0.55], [698.46, 1.1],
  [523.25, 0.35], [523.25, 0.18], [1046.50, 0.55], [880.00, 0.55], [698.46, 0.55], [659.25, 0.55], [587.33, 1.1],
  [932.33, 0.35], [932.33, 0.18], [880.00, 0.55], [698.46, 0.55], [783.99, 0.55], [698.46, 1.1]
];

function playBirthdayNote(frequency, duration, startOffset) {
  const oscillator = birthdayAudioContext.createOscillator();
  const gain = birthdayAudioContext.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.0001, startOffset);
  gain.gain.exponentialRampToValueAtTime(0.16, startOffset + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, startOffset + duration);

  oscillator.connect(gain);
  gain.connect(birthdayAudioContext.destination);
  oscillator.start(startOffset);
  oscillator.stop(startOffset + duration);

  activeBirthdayNotes.add(oscillator);
  oscillator.onended = () => {
    activeBirthdayNotes.delete(oscillator);
  };
}

function playBirthdayMelody() {
  if (!birthdayPlaying) return;

  const now = birthdayAudioContext.currentTime;
  let offset = now;

  birthdayMelody.forEach(([frequency, duration]) => {
    playBirthdayNote(frequency, duration, offset);
    offset += duration + 0.08;
  });

  birthdayTimer = setTimeout(playBirthdayMelody, (offset - now) * 1000);
}

function toggleMusic() {
  const musicButton = document.getElementById("musicButton");

  if (birthdayPlaying) {
    birthdayPlaying = false;
    clearTimeout(birthdayTimer);
    activeBirthdayNotes.forEach(oscillator => {
      oscillator.stop();
      oscillator.disconnect();
    });
    activeBirthdayNotes.clear();
    musicButton.textContent = "♫ Play Music";
    return;
  }

  birthdayAudioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  birthdayAudioContext.resume();
  birthdayPlaying = true;
  musicButton.textContent = "♫ Pause Music";
  playBirthdayMelody();
}


// ======================================
// 4. OPEN LOVE LETTER 💌
// ======================================

function openLetter() {
  const letter =
    document.getElementById("letterMessage");

  const envelope =
    document.getElementById("envelopeBox");

  letter.classList.toggle("hidden");

  envelope.classList.toggle("opened");
}


// ======================================
// 5. KISS AND HUG 💋
// ======================================

function giveKiss() {
  const message =
    document.getElementById("affectionMessage");

  message.innerHTML =
    "Muaaaah!! 💋💋 Sending you a million kisses, Prem! ❤️";

  createFloatingLove("💋");
}

function giveHug() {
  const message =
    document.getElementById("affectionMessage");

  message.innerHTML =
    "A biiig warm hug for my favourite boy! 🫂❤️";

  createFloatingLove("💗");
}

function createFloatingLove(symbol) {
  const container =
    document.getElementById("floatingLove");

  const heart = document.createElement("span");

  heart.textContent = symbol;

  heart.style.position = "absolute";
  heart.style.left = Math.random() * 80 + 10 + "%";
  heart.style.bottom = "0";
  heart.style.fontSize = "30px";
  heart.style.pointerEvents = "none";
  heart.style.animation = "floatUp 3s ease forwards";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3000);
}


// ======================================
// 6. REVEAL SECRET MESSAGE ❤️
// ======================================

function revealSecret() {
  const secret =
    document.getElementById("secretMessage");

  secret.classList.toggle("hidden");

  if (!secret.classList.contains("hidden")) {
    createFloatingLove("❤️");
  }
}


// ======================================
// 7. FIREWORKS SURPRISE 🎆
// ======================================

const canvas =
  document.getElementById("fireworksCanvas");

const ctx = canvas.getContext("2d");

let fireworks = [];
let animationRunning = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;

    this.speedX = Math.cos(angle) * speed;
    this.speedY = Math.sin(angle) * speed;

    this.alpha = 1;
    this.gravity = 0.05;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    this.speedY += this.gravity;
    this.alpha -= 0.015;
  }

  draw() {
    ctx.globalAlpha = Math.max(0, this.alpha);

    ctx.beginPath();
    ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

    ctx.fillStyle = this.color;
    ctx.fill();

    ctx.globalAlpha = 1;
  }
}


function createFirework(x, y) {
  const colors = [
    "#ff69b4",
    "#ff1493",
    "#ffd700",
    "#ffffff",
    "#ff6b81",
    "#c77dff"
  ];

  const color =
    colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 60; i++) {
    fireworks.push(
      new Particle(x, y, color)
    );
  }
}


function animateFireworks() {
  if (!animationRunning) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((particle) => {
    particle.update();
    particle.draw();
  });

  fireworks = fireworks.filter(
    particle => particle.alpha > 0
  );

  if (Math.random() < 0.06) {
    createFirework(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.6
    );
  }

  requestAnimationFrame(animateFireworks);
}


function startFireworks() {
  if (!animationRunning) {
    animationRunning = true;
    animateFireworks();
  }

  for (let i = 0; i < 5; i++) {
    createFirework(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.6
    );
  }

  const message = document.querySelector(".final-love");

  message.textContent =
    "HAPPY BIRTHDAY, MY PREM! I LOVE YOU! ❤️💗";

  message.style.transform = "scale(1.1)";
}


// ======================================
// 8. KISS GAME 🎮
// ======================================

let noKissAttempts = 0;

function answerKiss(wantsKiss) {
  const message = document.getElementById("kissGameMessage");

  if (wantsKiss) {
    noKissAttempts = 0;
    message.textContent = "Correct answer 😚 Now you get 21 kisses! 💋";
    for (let i = 0; i < 21; i++) {
      setTimeout(() => createFloatingLove("💋"), i * 70);
    }
  } else {
    noKissAttempts++;
    const teasingLines = [
      "Are you sure? 🥺",
      "The kiss train has no brakes! 🚂💋",
      "Wrong button, handsome 😏",
      "Nice try! You still get a kiss! 💋"
    ];
    message.textContent = teasingLines[Math.min(noKissAttempts - 1, teasingLines.length - 1)];
    moveNoKissButton();
  }
}

function moveNoKissButton() {
  const button = document.getElementById("noKissButton");
  const container = button.parentElement;
  const maxX = Math.max(0, container.clientWidth - button.offsetWidth - 20);
  const maxY = 35;

  button.style.position = "absolute";
  button.style.left = `${Math.random() * maxX}px`;
  button.style.top = `${Math.random() * maxY}px`;
}

function setupKissGame() {
  const noButton = document.getElementById("noKissButton");
  if (noButton) {
    noButton.addEventListener("mouseenter", moveNoKissButton);
    noButton.addEventListener("touchstart", event => {
      event.preventDefault();
      moveNoKissButton();
    });
  }
}

setupKissGame();
