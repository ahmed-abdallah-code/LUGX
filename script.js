const topCategories = [
  { name: "Action",    img: "assets/categories-01.jpg" },
  { name: "RPG",       img: "assets/categories-02.jpg" },
  { name: "Adventure",    img: "assets/categories-03.jpg" },
  { name: "Shooter",       img: "assets/categories-04.jpg" },
  { name: "Strategy",  img: "assets/categories-05.jpg" },
];

const trendingGames = [
  { title: "Assassin's Creed",       category: "Action / RPG",           img: "assets/trending-01.jpg" },
  { title: "Cyberpunk 2077", category: "Open World",        img: "assets/trending-02.jpg" },
  { title: "God of War",           category: "Adventure",           img: "assets/trending-03.jpg" },
  { title: "Elden Ring",              category: "Dark Fantasy",        img: "assets/trending-04.jpg" },
];

const mostPlayedGames = [
  { title: "Assassin's Creed",              category: "Action",       img: "assets/top-game-01.jpg" },
  { title: "Cyberpunk 2077",               category: "Open World", img: "assets/top-game-02.jpg" },
  { title: "God of War",      category: "Adventure",          img: "assets/top-game-03.jpg" },
  { title: "Elden Ring",                  category: "Fantasy",        img: "assets/top-game-04.jpg" },
  { title: "Halo Infinite",               category: "Shooter",           img: "assets/top-game-05.jpg" },
  { title: "The Witcher 3",  category: "RPG",     img: "assets/top-game-06.jpg" },
];

// ─── RENDER ──────────────────────────────────────────────────────────────────

function renderTrendingGames() {
  if (!document.querySelector(".trending-games")) return;
  document.querySelector(".trending-games").innerHTML = trendingGames.map(g => `
    <div class="trending-game-card">
      <img src="${g.img}" alt="${g.title}" class="game-img">
      <div class="game-details">
        <div class="game-title-container">
          <h3 class="game-category">${g.category}</h3>
          <h3 class="game-title">${g.title}</h3>
        </div>
        <a href="#" class="view-details">
          <img src="assets/online-shopping.png" alt="View Details" class="view-details-img">
        </a>
      </div>
    </div>
  `).join("");
}

function renderMostPlayedGames() {
  const container = document.querySelector(".most-played-games");
  if (!container) return;
  container.innerHTML = mostPlayedGames.map(g => `
    <div class="most-played-game-card">
      <img src="${g.img}" alt="${g.title}" class="most-played-img">
      <div class="most-played-game-details">
        <h3 class="game-category">${g.category}</h3>
        <h3 class="game-title">${g.title}</h3>
        <button class="explore-btn" data-title="${g.title}" data-category="${g.category}">Explore</button>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".explore-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`Game: ${btn.dataset.title}\nGenre: ${btn.dataset.category}`);
    });
  });
}

function renderCategories() {
  if (!document.querySelector(".categories")) return;
  document.querySelector(".categories").innerHTML = topCategories.map(c => `
    <div class="category-card">
      <h3 class="category-text">${c.name}</h3>
      <div class="category-img-container">
        <img src="${c.img}" alt="${c.name}" class="category-img">
      </div>
    </div>
  `).join("");
}

// ─── ACTIVE NAV ──────────────────────────────────────────────────────────────

function initActiveNav() {
  if (document.querySelector(".nav-links .nav-selected")) return;
  const links = document.querySelectorAll(".nav-links a");

  function setActive(href) {
    links.forEach(a => a.classList.toggle("nav-selected", a.getAttribute("href") === href));
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
  }, { rootMargin: "-30% 0px -60% 0px" });

  document.querySelectorAll("section[id]").forEach(s => observer.observe(s));

  window.addEventListener("scroll", () => {
    if (window.scrollY < 200) setActive("#");
  }, { passive: true });

  setActive("#");
}

// ─── LOGIN POPUP ─────────────────────────────────────────────────────────────

const VALID_EMAIL = "admin@lugx.com";
const VALID_PASSWORD = "lugx2026";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function initLoginPopup() {
  const modal = document.getElementById("login-modal");
  if (!modal) return;

  const openModal = () => modal.classList.remove("hidden");
  document.getElementById("login-btn").addEventListener("click", openModal);
  const navLoginBtn = document.getElementById("nav-login-btn");
  if (navLoginBtn) navLoginBtn.addEventListener("click", openModal);
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  document.getElementById("login-form").addEventListener("submit", e => {
    e.preventDefault();
    const email    = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const emailErr = document.getElementById("email-error");
    const passErr  = document.getElementById("password-error");
    emailErr.textContent = passErr.textContent = "";

    let ok = true;

    if (!email) {
      emailErr.textContent = "Email is required."; ok = false;
    } else if (!EMAIL_REGEX.test(email)) {
      emailErr.textContent = "Enter a valid email address."; ok = false;
    } else if (email !== VALID_EMAIL) {
      emailErr.textContent = "Email not found."; ok = false;
    }

    if (!password) {
      passErr.textContent = "Password is required."; ok = false;
    } else if (ok && password !== VALID_PASSWORD) {
      passErr.textContent = "Incorrect password."; ok = false;
    }

    if (ok) { closeModal(); alert("Welcome back, Admin!"); }
  });
}

function closeModal() {
  document.getElementById("login-modal").classList.add("hidden");
  document.getElementById("login-form").reset();
  document.getElementById("email-error").textContent = "";
  document.getElementById("password-error").textContent = "";
}

// ─── SEARCH ──────────────────────────────────────────────────────────────────

function initSearch() {
  if (!document.getElementById("search-btn")) return;
  const run = () => {
    const q   = document.querySelector(".search-bar").value.trim().toLowerCase();
    const out = document.querySelector(".search-result");
    if (!q) { out.textContent = "Please enter a search term."; return; }
    const match = mostPlayedGames.find(g =>
      g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
    );
    out.innerHTML = match
      ? `Found: <strong>${match.title}</strong> — ${match.category}`
      : "No games found.";
  };

  document.getElementById("search-btn").addEventListener("click", run);
  document.querySelector(".search-bar").addEventListener("keydown", e => { if (e.key === "Enter") run(); });
}

// ─── VIEW ALL BUTTONS ────────────────────────────────────────────────────────

function initViewAllButtons() {
  if (!document.getElementById("view-all-trending")) return;
  document.getElementById("view-all-trending").addEventListener("click", () => {
    if (confirm("Are you sure you want to view all trending games?")) alert("Coming Soon!");
  });
  document.getElementById("view-all-most-played").addEventListener("click", () => {
    if (confirm("Are you sure you want to view all most played games?")) alert("Coming Soon!");
  });
}

// ─── VISIT COUNT ─────────────────────────────────────────────────────────────

function initVisitCount() {
  if (!document.getElementById("visit-count-number")) return;
  const count = (parseInt(localStorage.getItem("visitCount") || "0")) + 1;
  localStorage.setItem("visitCount", count);
  document.getElementById("visit-count-number").textContent = count;
}

// ─── HAMBURGER ───────────────────────────────────────────────────────────────

function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.querySelector(".nav-links");
  if (!hamburger) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}

// ─── CONTACT FORM ────────────────────────────────────────────────────────────

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name    = document.getElementById("contact-name").value.trim();
    const email   = document.getElementById("contact-email").value.trim();
    const age     = document.getElementById("contact-age").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    const nameErr    = document.getElementById("name-error");
    const emailErr   = document.getElementById("contact-email-error");
    const ageErr     = document.getElementById("age-error");
    const messageErr = document.getElementById("message-error");

    nameErr.textContent = emailErr.textContent = ageErr.textContent = messageErr.textContent = "";

    let ok = true;

    if (!name)                         { nameErr.textContent  = "Name is required.";            ok = false; }
    if (!email)                        { emailErr.textContent = "Email is required.";           ok = false; }
    else if (!EMAIL_REGEX.test(email)) { emailErr.textContent = "Enter a valid email address."; ok = false; }
    if (!age)                          { ageErr.textContent   = "Age is required.";             ok = false; }
    else if (age < 1 || age > 120)     { ageErr.textContent   = "Enter a valid age (1–120).";   ok = false; }
    if (!message)                      { messageErr.textContent = "Message cannot be empty.";   ok = false; }

    if (ok) {
      form.reset();
      const msg = document.getElementById("success-msg");
      msg.style.display = "block";
      setTimeout(() => { msg.style.display = "none"; }, 5000);
    }
  });
}

// ─── CONTACT LOGIN BTN ───────────────────────────────────────────────────────

function initContactLoginBtn() {
  if (document.getElementById("login-modal")) return;
  const redirect = () => { window.location.href = "index.html"; };
  const btn = document.getElementById("login-btn");
  if (btn) btn.addEventListener("click", redirect);
  const navBtn = document.getElementById("nav-login-btn");
  if (navBtn) navBtn.addEventListener("click", redirect);
}

// ─── INIT ────────────────────────────────────────────────────────────────────

renderTrendingGames();
renderMostPlayedGames();
renderCategories();
initActiveNav();
initLoginPopup();
initSearch();
initViewAllButtons();
initVisitCount();
initHamburger();
initContactForm();
initContactLoginBtn();
