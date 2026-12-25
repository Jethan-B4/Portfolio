/* =========================================================
   EDITABLE CONTENT
   Change the arrays below to update the site — no HTML/CSS
   knowledge needed. Everything else in this file just renders
   this data and wires up small interactions.
   ========================================================= */

const PROJECTS = [
  {
    status: "In development",
    title: "DAR–PMAS",
    summary: "Procurement management and automation for the Department of Agrarian Reform.",
    image: "public/images/procurement.svg",
    description:
      "During my practicum, I worked on the front end and managed the database for a student team building a procurement system for the Department of Agrarian Reform in Camarines Sur 1. Staff can track requests in real time, control access by role, and generate documents automatically.",
    tags: ["React", "TypeScript", "Database Admin", "Government / Civic Tech"],
    links: [
      { label: "Web repository", url: "https://github.com/Senn-9/DAR-Latest" },
      { label: "Mobile repository", url: "https://github.com/Jethan-B4/DAR-PMAS-Mobile" }
    ]
  },
  {
    status: "Capstone, 2025–2026",
    title: "Salubako",
    summary: "A game that invites players to explore the culture and history of Tinambac.",
    image: "public/images/salubako.webp",
    srcset: "public/images/salubako-480.webp 480w, public/images/salubako-800.webp 800w, public/images/salubako.webp 1152w",
    description:
      "For my capstone, I, along with my fellow students and professors, explored how a game could help preserve local culture and encourage tourism. Salubako turns facts about Tinambac, Camarines Sur, into discoveries players make as they explore the town.",
    tags: ["Game Design", "Cultural Preservation", "Capstone Research"],
    links: [
      { label: "Paper repository", url: "https://github.com/Jethan-B4/LaTeX_Salubako" }
    ]
  },
  {
    status: "Course project, 2026",
    title: "Financial Dashboard",
    summary: "A full-stack dashboard for tracking invoices and revenue with Next.js.",
    image: "public/images/finance.svg",
    description:
      "I built this dashboard for Vercel’s Next.js App Router course. Users can sign in, search invoices, and browse results page by page. React Server Components fetch data from PostgreSQL, and Server Actions handle updates.",
    tags: ["Next.js", "React", "PostgreSQL", "Tailwind CSS"],
    links: [
      { label: "Project repository", url: "https://github.com/Jethan-B4/Next.js-Project" }
    ]
  },
  {
    status: "In development, 2026",
    title: "Sirum",
    summary: "An offline mobile reader for EPUB, TXT, and PDF files with synced reading progress.",
    image: "public/images/sirum.svg",
    description:
      "Sirum keeps books on the device and uses SQLite for offline reading. Supabase syncs progress, bookmarks, notes, highlights, and preferences across devices. For large EPUBs, a JavaScript parser breaks chapters into smaller sections so the reader only renders what’s near the current page.",
    tags: ["React Native", "Expo", "TypeScript", "SQLite", "Supabase", "Offline-First"],
    links: [
      { label: "Project repository", url: "https://github.com/Jethan-B4/Project-Sirum" }
    ]
  },
];

const SKILLS = [
  "Web Development",
  "Cybersecurity",
  "Mobile App Development",
  "Database Management",
  "Internet of Things (IoT)",
  "Design & Visualization"
];


const CERTS = [
  {
    title: "Microsoft Office Specialist: Excel Associate (Microsoft 365 Apps)",
    provider: "Microsoft",
    issued: "December 2023",
    certId: "d2f4b84c-e171-401e-877f-a7ff4c8f5bf4",
    description:
      "Creating and editing multi-sheet workbooks and presenting data in budgets, financial statements, and charts.",
    link: "https://www.credly.com/badges/d2f4b84c-e171-401e-877f-a7ff4c8f5bf4/public_url"
  },
  {
    title: "PhilNITS Information Technology Passport Certification",
    provider: "PhilNITS",
    issued: "April 2025",
    certId: "IP10-0044",
    description:
      "The IT Passport is part of a common examination program coordinated by the Information Technology Professionals Examination Council (ITPEC). The linked results list Philippine passers.",
    link: "https://www.itpec.org/statsandresults/all-passers-information/Philippines/2025S_IP.pdf"
  }, {
    title: "Introduction to Cybersecurity",
    provider: "Cisco",
    issued: "September 2026",
    certId: "e222ede1-5359-421f-9026-f3ac039925ab",
    description:
      "How cyber threats affect different industries, how to recognize vulnerabilities, and the basics of threat detection and defense.",
    link: "https://www.credly.com/badges/e222ede1-5359-421f-9026-f3ac039925ab/public_url"
  }, {
    title: "Networking Basics",
    provider: "Cisco",
    issued: "October 2026",
    certId: "37ab5164-da3c-402b-9907-288665de1837",
    description:
      "Network devices, cabling, IP addressing, and application protocols, with practical exercises in Cisco Packet Tracer and home wireless networking.",
    link: "https://www.credly.com/badges/37ab5164-da3c-402b-9907-288665de1837/public_url"
  },
  {
    title: "Introduction to Cybersecurity 1",
    provider: "East West International Educational Specialists, Inc.",
    issued: "August 2026",
    certId: "ad71faa4-9b90-4ed1-9ffb-12efa82e01f5",
    description:
      "Using technology, processes, and access controls to protect devices, networks, applications, and data.",
    link: "https://www.credly.com/badges/ad71faa4-9b90-4ed1-9ffb-12efa82e01f5/public_url"
  },
  {
    title: "Next.js App Router Fundamentals",
    provider: "Vercel",
    issued: "September 2026",
    description:
      "Building a financial dashboard with React Server Components, streaming, data updates, search, pagination, and authentication, then deploying it on Vercel.",
    link: "https://nextjs.org/learn/certificate?course=dashboard-app&user=169321&certId=dashboard-app-169321-1789282799769"
  }
];


const byId = id => document.getElementById(id);
const arrow = '<svg class="icon" aria-hidden="true"><use href="#diagonal"/></svg>';

function setupProjects() {
  const list = byId("projectList");
  const modal = byId("projectModal");
  let current = 0;

  function preview(project, inDialog = false) {
    const sizes = inDialog ? "min(92vw, 660px)" : "auto, (max-width: 740px) min(89vw, 560px), min(43vw, 576px)";
    const sources = project.srcset ? `srcset="${project.srcset}" sizes="${sizes}"` : "";
    return `<img src="${project.image}" ${sources} alt="" width="1000" height="500"
      decoding="async" ${inDialog ? "" : 'loading="lazy" fetchpriority="low"'}>`;
  }

  function showProject(index) {
    current = index;
    const project = PROJECTS[index];
    byId("projectDetail").innerHTML = `
      ${preview(project, true)}
      <p class="status">${project.status}</p>
      <h2 id="projectTitle">${project.title}</h2>
      <p>${project.description}</p>
      <ul class="tags">${project.tags.map(tag => `<li>${tag}</li>`).join("")}</ul>
      <div class="project-links">
        ${project.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener">${link.label} ${arrow}</a>`).join("")}
      </div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    modal.querySelector("[data-close]").focus({ preventScroll: true });
  }

  PROJECTS.forEach((project, index) => {
    const card = document.createElement("button");
    card.className = "project";
    card.setAttribute("aria-haspopup", "dialog");
    card.innerHTML = `
      <span class="preview">${preview(project)}</span>
      <span class="project-info">
        <span class="project-title">${project.title}</span>
        <span>${project.summary}</span>
      </span>
      <span class="project-arrow">${arrow}</span>`;
    card.addEventListener("click", () => showProject(index));
    list.append(card);
  });
  byId("nextProject").addEventListener("click", () => showProject((current + 1) % PROJECTS.length));

  const views = document.querySelectorAll(".views button");
  function setView(view) {
    list.dataset.view = view;
    views.forEach(button => button.setAttribute("aria-pressed", button.dataset.view === view));
  }
  try { setView(localStorage.getItem("projectView") || "grid"); } catch {}
  views.forEach(button => button.addEventListener("click", () => {
    setView(button.dataset.view);
    try { localStorage.setItem("projectView", button.dataset.view); } catch {}
  }));
}

function renderSkills() {
  byId("skillList").innerHTML = SKILLS.map(skill => `<li>${skill}</li>`).join("");
  byId("certList").innerHTML = CERTS.map(cert => `
    <details>
      <summary>
        <span>${cert.title}<small>${cert.provider} · ${cert.issued}</small></span>
      </summary>
      <p>${cert.description}</p>
      ${cert.certId ? `<small>Credential ID · ${cert.certId}</small>` : ""}
      <a href="${cert.link}" target="_blank" rel="noopener">View credential ${arrow}</a>
    </details>`).join("");
}

function setupTheme() {
  const toggle = byId("themeToggle");
  const root = document.documentElement;
  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute("aria-pressed", theme === "dark");
    toggle.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }
  applyTheme(root.dataset.theme);
  toggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
    try { if (localStorage.getItem("theme")) return; } catch {}
    applyTheme(event.matches ? "dark" : "light");
  });
}

function setupNavigation() {
  const nav = byId("nav");
  const toggle = byId("navToggle");
  function setMenu(open) {
    if (open === nav.classList.contains("open")) return;
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!nav.contains(event.target) && event.target !== toggle) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Highlight the first section still visible below the sticky header.
  // The short contact section can't always scroll to the top, so include the footer.
  if (!("IntersectionObserver" in window)) return;
  const links = [...document.querySelectorAll(".site-header a[href^='#']:not(.brand)")];
  const sections = links.map(link => link.hash === "#top" ? document.querySelector(".hero") : document.querySelector(link.hash));
  const footer = document.querySelector("footer");
  const visible = new Set();
  let active = links[0];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    const index = visible.has(footer) ? links.length - 1 : sections.findIndex(section => visible.has(section));
    if (index < 0 || links[index] === active) return;
    active.removeAttribute("aria-current");
    active = links[index];
    active.setAttribute("aria-current", "location");
  }, { rootMargin: "-125px 0px 0px" });
  sections.forEach(section => observer.observe(section));
  observer.observe(footer);
}

function setupClock() {
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila", hour: "numeric", minute: "2-digit"
  });
  const clock = byId("localTime");
  let timer;
  const update = () => {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = format.format(now);
    timer = setTimeout(update, 60000 - (now.getTime() % 60000));
  };
  document.addEventListener("visibilitychange", update);
  update();
}

let toastTimer;
function notify(message) {
  clearTimeout(toastTimer);
  const toast = byId("toast");
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ""; }, 4500);
}

function setupContact() {
  const modal = byId("contactModal");
  const form = byId("contactForm");
  const submit = form.querySelector('[type="submit"]');
  const error = byId("formError");

  byId("emailBtn").addEventListener("click", () => modal.showModal());
  byId("copyEmail").addEventListener("click", async () => {
    const email = byId("emailLink");
    try {
      await navigator.clipboard.writeText(email.textContent);
      notify("Email address copied");
    } catch {
      getSelection().selectAllChildren(email);
      notify("Email selected. Use your device’s copy command.");
    }
  });

  // Keep native form delivery for a page opened directly from disk.
  if (location.protocol === "file:") return;
  const url = new URL(location.href);
  if (url.searchParams.get("sent") === "true") {
    notify("Message sent. Thanks for reaching out!");
    url.searchParams.delete("sent");
    history.replaceState(null, "", url);
  }
  url.searchParams.set("sent", "true");
  form.elements._next.value = url.href;

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    data.set("_subject", data.get("subject"));
    error.textContent = "";
    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const response = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST", headers: { Accept: "application/json" }, body: data
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error("Delivery unconfirmed");
      form.reset();
      modal.close();
      notify("Message sent. Thanks for reaching out!");
    } catch {
      error.textContent = "Couldn’t confirm delivery. Try again or email me directly at " + byId("emailLink").textContent + ".";
      if (!modal.open) notify(error.textContent);
    } finally {
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });
}

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => dialog.close());
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});

setupTheme();
setupProjects();
renderSkills();
setupNavigation();
setupClock();
setupContact();
byId("year").textContent = new Date().getFullYear();
