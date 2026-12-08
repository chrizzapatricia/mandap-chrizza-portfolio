// JSON-Driven Personal Portfolio
// Flow: fetch data/portfolio.json -> response.json() -> render into the DOM

const DATA_URL = "data/portfolio.json"; // relative path (works on GitHub Pages)

// Helper: create an element with an optional class and text
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

// ---------- Load JSON ----------
async function loadPortfolio() {
  const status = document.getElementById("status");
  status.textContent = "Loading portfolio...";

  try {
    const response = await fetch(DATA_URL);

    // Check the response before parsing
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }

    const data = await response.json();
    renderPortfolio(data);

    status.hidden = true;
    document.querySelectorAll("main section").forEach(function (section) {
      section.hidden = false;
    });
  } catch (error) {
    status.textContent = "Sorry, the portfolio content could not be loaded. Please check your connection and refresh the page.";
    status.classList.add("status-error");
  }
}

// ---------- Render ----------
function renderPortfolio(data) {
  renderHero(data.personalInfo);
  renderAbout(data.personalInfo.about);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(data.personalInfo.email, data.socialLinks);
  renderFooter(data.footer);
}

function renderHero(info) {
  document.title = info.fullName + " | Portfolio";
  document.getElementById("nav-logo").textContent = info.shortName;

  const hero = document.getElementById("home");

  const img = createEl("img", "hero-img");
  img.src = info.profileImage;
  img.alt = info.profileAlt;
  img.width = 260;
  img.height = 260;

  const text = createEl("div", "hero-text");
  text.append(
    createEl("h1", "", info.fullName),
    createEl("p", "hero-title", info.title),
    createEl("p", "hero-tagline", info.tagline)
  );

  const cta = createEl("a", "btn", info.cta.text);
  cta.href = info.cta.link;
  text.append(cta);

  hero.append(img, text);
}

function renderAbout(about) {
  const box = document.getElementById("about-content");

  const interestList = createEl("ul", "interest-list");
  about.interests.forEach(function (interest) {
    interestList.append(createEl("li", "", interest));
  });

  box.append(
    createEl("p", "", about.introduction),
    createEl("p", "", about.background),
    createEl("h3", "", "Interests"),
    interestList,
    createEl("h3", "", "Goals"),
    createEl("p", "", about.goals)
  );
}

function renderSkills(skills) {
  const list = document.getElementById("skills-list");

  skills.forEach(function (group) {
    const card = createEl("article", "card");
    const items = createEl("ul", "tag-list");

    group.items.forEach(function (item) {
      items.append(createEl("li", "tag", item));
    });

    card.append(createEl("h3", "", group.category), items);
    list.append(card);
  });
}

function renderProjects(projects) {
  const list = document.getElementById("projects-list");

  projects.forEach(function (project) {
    const card = createEl("article", "card project-card");
    card.dataset.tech = project.technologies.join("|");

    const img = createEl("img", "project-img");
    img.src = project.image;
    img.alt = project.imageAlt || project.title;
    img.loading = "lazy";
    img.width = 1000;
    img.height = 520;

    const techList = createEl("ul", "tag-list");
    project.technologies.forEach(function (tech) {
      techList.append(createEl("li", "tag", tech));
    });

    const link = createEl("a", "btn btn-small", "View Project");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", "View project: " + project.title + " (opens in a new tab)");

    const body = createEl("div", "project-body");
    body.append(createEl("h3", "", project.title), createEl("p", "", project.description), techList, link);

    card.append(img, body);
    list.append(card);
  });

  renderFilters(projects);
}

function renderEducation(education) {
  const list = document.getElementById("education-list");

  education.forEach(function (record) {
    const card = createEl("article", "card");
    card.append(
      createEl("h3", "", record.program),
      createEl("p", "edu-school", record.institution),
      createEl("p", "edu-years", record.years),
      createEl("p", "", record.description)
    );
    list.append(card);
  });
}

function renderContact(email, socialLinks) {
  const box = document.getElementById("contact-content");

  const emailLink = createEl("a", "btn", email);
  emailLink.href = "mailto:" + email;

  const socials = createEl("ul", "social-list");
  socialLinks.forEach(function (social) {
    const li = createEl("li");
    const a = createEl("a", "social-link", social.platform);
    a.href = social.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", social.platform + " profile (opens in a new tab)");
    li.append(a);
    socials.append(li);
  });

  box.append(createEl("p", "", "Feel free to reach me by email or through my profiles:"), emailLink, socials);
}

function renderFooter(footer) {
  const year = new Date().getFullYear();
  document.getElementById("footer-text").textContent =
    "© " + year + " " + footer.copyrightName + ". All rights reserved.";
}

// ---------- Feature 1: Project filter (buttons built from the JSON technologies) ----------
function renderFilters(projects) {
  const bar = document.getElementById("project-filters");
  const allTech = projects.flatMap(function (p) { return p.technologies; });
  const uniqueTech = ["All"].concat(Array.from(new Set(allTech)));

  uniqueTech.forEach(function (tech) {
    const btn = createEl("button", "filter-btn", tech);
    btn.type = "button";
    btn.setAttribute("aria-pressed", tech === "All" ? "true" : "false");
    btn.addEventListener("click", function () {
      filterProjects(tech);
      bar.querySelectorAll(".filter-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
    bar.append(btn);
  });
}

function filterProjects(tech) {
  document.querySelectorAll(".project-card").forEach(function (card) {
    const techs = card.dataset.tech.split("|");
    card.hidden = !(tech === "All" || techs.includes(tech));
  });
}

// ---------- Feature 2: Mobile menu ----------
function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");

  function setMenu(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.textContent = open ? "✕" : "☰";
  }

  toggle.addEventListener("click", function () {
    setMenu(!links.classList.contains("open"));
  });

  // Close the menu after choosing a link
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
}

// ---------- Feature 3: Dark / light mode (saved in localStorage) ----------
function setupThemeToggle() {
  const toggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    toggle.textContent = isDark ? "☀️" : "🌙";
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  applyTheme(localStorage.getItem("theme") || "light");

  toggle.addEventListener("click", function () {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
}

// ---------- Feature 4: Back-to-top button ----------
function setupBackToTop() {
  const btn = document.getElementById("back-to-top");

  window.addEventListener("scroll", function () {
    btn.hidden = window.scrollY < 400;
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ---------- Start ----------
setupMobileMenu();
setupThemeToggle();
setupBackToTop();
loadPortfolio();
