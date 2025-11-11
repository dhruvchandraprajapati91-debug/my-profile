// ================= Typing Effect on Header =================
document.addEventListener("DOMContentLoaded", () => {
  const headline = document.querySelector("header h1");
  const phrases = [
    "Dhruv Chandra Prajapati",
    "Aspiring Web Developer",
    "HTML • CSS • JavaScript • Python"
  ];

  let pIndex = 0, charIndex = 0, forward = true;

  function typeLoop() {
    const current = phrases[pIndex];
    if (forward) {
      charIndex++;
      headline.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        forward = false;
        setTimeout(typeLoop, 1000);
        return;
      }
    } else {
      charIndex--;
      headline.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        forward = true;
        pIndex = (pIndex + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, forward ? 120 : 60);
  }
  typeLoop();
});

// ================= Background Video Toggle =================
const bgVideo = document.querySelector(".bg-video");
if (bgVideo) {
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "video-toggle-btn";
  toggleBtn.innerText = "⏸";
  document.body.appendChild(toggleBtn);

  toggleBtn.addEventListener("click", () => {
    if (bgVideo.paused) {
      bgVideo.play();
      toggleBtn.innerText = "⏸";
    } else {
      bgVideo.pause();
      toggleBtn.innerText = "▶️";
    }
  });
}

// ================= Skills Animation =================
const skillItems = document.querySelectorAll(".skills ul li");
skillItems.forEach(item => {
  item.addEventListener("mouseover", () => {
    item.style.transform = "scale(1.1)";
    item.style.transition = "transform 0.3s ease";
  });
  item.addEventListener("mouseout", () => {
    item.style.transform = "scale(1)";
  });
});

// ================= Contact Form Validation =================
const form = document.querySelector(".contact-form");

// Show toast notification
function showToast(message, success = true) {
  const toast = document.createElement("div");
  toast.className = `toast ${success ? "success" : "error"}`;
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const message = form.querySelector("#message").value.trim();

    fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        showToast("Message saved in Database ✅");
        form.reset();
      } else {
        showToast("Error: " + data.message, false);
      }
    })
    .catch(() => showToast("Server error ❌", false));
  });
}
