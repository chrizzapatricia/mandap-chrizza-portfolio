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

    // Features that need the rendered content
    setupActiveNav();
    setupScrollReveal();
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

  // Name: the last name gets a highlight
  const nameParts = info.fullName.split(" ");
  const lastName = nameParts.pop();
  const h1 = createEl("h1", "", nameParts.join(" ") + " ");
  h1.append(createEl("span", "name-last", lastName));

  const text = createEl("div", "hero-text");
  text.append(
    createEl("p", "hero-title", info.title),
    h1,
    createEl("p", "hero-tagline", info.tagline)
  );

  const actions = createEl("div", "hero-actions");
  const cta = createEl("a", "btn btn-arrow", info.cta.text);
  cta.href = info.cta.link;
  const contactBtn = createEl("a", "btn btn-outline", "Get in Touch");
  contactBtn.href = "#contact";
  actions.append(cta, contactBtn);
  text.append(actions);

  // Photo inside a Figma-style selection frame
  const img = createEl("img", "hero-img");
  img.src = info.profileImage;
  img.alt = info.profileAlt;
  img.width = 320;
  img.height = 320;

  const frame = createEl("div", "hero-frame");
  frame.append(img, createEl("span", "frame-label", info.shortName));
  ["tl", "tr", "bl", "br"].forEach(function (corner) {
    const handle = createEl("span", "handle handle-" + corner);
    handle.setAttribute("aria-hidden", "true");
    frame.append(handle);
  });

  // Floating "cursor" labels use the first two interests from the JSON
  info.about.interests.slice(0, 2).forEach(function (interest, index) {
    const chip = createEl("span", "cursor-chip chip-" + (index + 1), interest);
    chip.setAttribute("aria-hidden", "true");
    frame.append(chip);
  });

  const visual = createEl("div", "hero-visual");
  visual.append(frame);

  hero.append(text, visual);
}

function renderAbout(about) {
  const box = document.getElementById("about-content");

  const main = createEl("div", "about-main");
  main.append(
    createEl("p", "", about.introduction),
    createEl("p", "", about.background)
  );

  const interestList = createEl("ul", "tag-list");
  about.interests.forEach(function (interest) {
    interestList.append(createEl("li", "tag", interest));
  });

  const side = createEl("div", "card about-side");
  side.append(
    createEl("h3", "", "Interests"),
    interestList,
    createEl("h3", "", "Goals"),
    createEl("p", "", about.goals)
  );

  box.append(main, side);
}

function renderSkills(skills) {
  const list = document.getElementById("skills-list");

  skills.forEach(function (group) {
    const card = createEl("article", "card skill-card");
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
    card.dataset.search = (project.title + " " + project.description + " " + project.technologies.join(" ")).toLowerCase();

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

    const media = createEl("div", "project-media");
    media.append(img);

    const link = createEl("a", "btn btn-small btn-arrow", "View Project");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", "View project: " + project.title + " (opens in a new tab)");

    const body = createEl("div", "project-body");
    body.append(createEl("h3", "", project.title), createEl("p", "", project.description), techList, link);

    card.append(media, body);
    list.append(card);
  });

  renderFilters(projects);
}

function renderEducation(education) {
  const list = document.getElementById("education-list");

  education.forEach(function (record) {
    const card = createEl("article", "card edu-card");
    card.append(
      createEl("p", "edu-years", record.years),
      createEl("h3", "", record.program),
      createEl("p", "edu-school", record.institution),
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

// ---------- Feature 1: Project filter + Feature 5: Project search ----------
// Both work together: a card shows only if it matches the chosen technology AND the search text.
let currentTech = "All";
let currentSearch = "";

function applyProjectFilters() {
  let visibleCount = 0;

  document.querySelectorAll(".project-card").forEach(function (card) {
    const techs = card.dataset.tech.split("|");
    const matchesTech = currentTech === "All" || techs.includes(currentTech);
    const matchesSearch = card.dataset.search.includes(currentSearch);
    card.hidden = !(matchesTech && matchesSearch);
    if (!card.hidden) visibleCount++;
  });

  document.getElementById("no-results").hidden = visibleCount > 0;
}

function setupSearch() {
  document.getElementById("project-search").addEventListener("input", function (event) {
    currentSearch = event.target.value.trim().toLowerCase();
    applyProjectFilters();
  });
}

function renderFilters(projects) {
  const bar = document.getElementById("project-filters");
  const allTech = projects.flatMap(function (p) { return p.technologies; });
  const uniqueTech = ["All"].concat(Array.from(new Set(allTech)));

  uniqueTech.forEach(function (tech) {
    const btn = createEl("button", "filter-btn", tech);
    btn.type = "button";
    btn.setAttribute("aria-pressed", tech === "All" ? "true" : "false");
    btn.addEventListener("click", function () {
      currentTech = tech;
      applyProjectFilters();
      bar.querySelectorAll(".filter-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    });
    bar.append(btn);
  });
}

// ---------- Feature 6: Active navigation (highlights the section you are viewing) ----------
function setupActiveNav() {
  const links = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section");

  function updateActiveLink() {
    let currentId = sections[0].id;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 120) {
        currentId = section.id;
      }
    });

    // At the very bottom of the page, highlight the last section
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      currentId = sections[sections.length - 1].id;
    }

    links.forEach(function (link) {
      const isActive = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();
}

// ---------- Design: fade sections and cards in as they scroll into view ----------
function setupScrollReveal() {
  // Skip the animation if the user prefers less motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const items = document.querySelectorAll(".section, .card");
  items.forEach(function (item) {
    item.classList.add("reveal");
  });

  // Show every item that has reached the screen (or was scrolled past)
  function revealItems() {
    items.forEach(function (item) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.92) {
        item.classList.add("is-visible");
      }
    });
  }

  window.addEventListener("scroll", revealItems);
  window.addEventListener("resize", revealItems);
  revealItems();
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

  // Close the menu with the Escape key and return focus to the menu button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && links.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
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
setupSearch();
loadPortfolio();
