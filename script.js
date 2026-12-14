// === Dark / Light Mode Toggle ===
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  if (themeToggle) themeToggle.textContent = "🌙 الليلي";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeToggle.textContent = isLight ? "🌙 الليلي" : "☀️ النهاري";
  });
}

// === Cartoon Character Choreography (index.html) ===
const cartoon = document.getElementById("cartoon-dev");
const bubble = document.getElementById("welcome-bubble");

if (cartoon && bubble) {
  // Stage 1: Sipping coffee (default state)
  setTimeout(() => {
    // Stage 2: Surprised, drops coffee, waves, shows Welcome
    cartoon.classList.add("state-surprised");
    bubble.classList.add("show");
  }, 1100);

  setTimeout(() => {
    // Stage 3: Opens MacBook, smiles, and sips coffee
    cartoon.classList.remove("state-surprised");
    cartoon.classList.add("state-coding");
  }, 3200);
}

// === Typing Effect (index.html) ===
const typingEl = document.getElementById("typing-text");
if (typingEl) {
  const titles = [
    "مهندس فرونت إند",
    "مطور واجهات ويب",
    "مبرمج Python"
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const current = titles[titleIndex];
    typingEl.textContent = current.slice(0, charIndex);

    if (!isDeleting && charIndex < current.length) {
      charIndex++;
      setTimeout(typeLoop, 85);
    } else if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1400);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeLoop, 45);
    } else {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      setTimeout(typeLoop, 300);
    }
  }

  typeLoop();
}

// === Copy WhatsApp Number ===
const copyBtn = document.getElementById("copy-phone");
const toast = document.getElementById("toast");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("01287098760");
      showToast("تم نسخ الرقم: 01287098760 ✓");
    } catch {
      showToast("الرقم: 01287098760");
    }
  });
}

// === Quick WhatsApp Contact Form (index.html) ===
const contactForm = document.getElementById("quick-contact");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitor-name").value.trim();
    const project = document.getElementById("visitor-msg").value.trim();
    if (!name || !project) return;

    const fullText = `اسمي ${name}، فكرة مشروعي: ${project}`;
    const url = `https://wa.me/201287098760?text=${encodeURIComponent(fullText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// === Skills Filter Tabs (skills.html) ===
const filterButtons = document.querySelectorAll(".filter-btn");
const skillBoxes = document.querySelectorAll(".lang-box");

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      skillBoxes.forEach((box) => {
        const show = filter === "all" || box.dataset.category === filter;
        box.style.display = show ? "block" : "none";
      });
    });
  });
}
