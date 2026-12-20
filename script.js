function updateTime() {
const now = new Date();
let hours = now.getHours();
const minutes = String(now.getMinutes()).padStart(2, "0");
const seconds = String(now.getSeconds()).padStart(2, "0");
const ampm = hours >= 12 ? "PM" : "AM";
const currentHour = hours;
hours = hours % 12 || 12;
const formattedHours = String(hours).padStart(2, "0");
const clockEl = document.getElementById("clock");
if (clockEl) {
clockEl.textContent = `${formattedHours}:${minutes}:${seconds} ${ampm}`;
}
let greeting = "GOOD EVENING!";
if (currentHour >= 5 && currentHour < 12) {
greeting = "GOOD MORNING!";
} else if (currentHour >= 12 && currentHour < 18) {
greeting = "GOOD AFTERNOON!";
}
const greetingEl = document.getElementById("time-greeting");
if (greetingEl) {
greetingEl.textContent = greeting;
}
const dateEl = document.getElementById("date");
if (dateEl) {
dateEl.textContent = now.toLocaleDateString(undefined, {
weekday: "long",
year: "numeric",
month: "long",
day: "numeric"
});
}
}
updateTime();
setInterval(updateTime, 1000);
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navItems = document.querySelectorAll("#nav-menu li");
const navLinks = document.querySelectorAll("#nav-menu a[data-nav]");
function setActiveNav(targetName) {
navItems.forEach((item) => {
const link = item.querySelector("a[data-nav]");
if (!link) return;
item.classList.toggle("is-active", link.dataset.nav === targetName);
});
}
if (navToggle && navMenu) {
navToggle.addEventListener("click", () => {
const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
navToggle.setAttribute("aria-expanded", String(!isExpanded));
navMenu.classList.toggle("is-open", !isExpanded);
});
window.addEventListener("resize", () => {
if (window.innerWidth > 768) {
navToggle.setAttribute("aria-expanded", "false");
navMenu.classList.remove("is-open");
}
});
}
const workSection = document.getElementById("work");
const workLauncher = document.getElementById("work-launcher");
const workGrid = document.getElementById("work-grid");
const workCloseBtn = document.getElementById("work-close-btn");
const workSubtitle = document.getElementById("work-subtitle");
const filterButtons = document.querySelectorAll(".filter-btn[data-category]");
const launcherButtons = document.querySelectorAll(".work-launcher-item[data-category]");
const workCards = document.querySelectorAll(".work-card[data-category]");
const defaultWorkSubtitle =
"Pick a category first to open its projects and keep the layout clean.";
const categorySubtitles = {
websites: "Focused view: Web development and interactive site builds.",
books: "Focused view: Personal poetry collections and written titles.",
pubmat: "Focused view: Visual posters and publication materials."
};
let activeCategory = null;
function revealWorkSection() {
if (!workSection) return;
workSection.classList.remove("is-scroll-hidden");
workSection.classList.add("is-revealed");
}
function openWorkCategory(category) {
if (!workLauncher || !workGrid) return;
activeCategory = category;
workLauncher.hidden = true;
workGrid.hidden = false;
if (workCloseBtn) {
workCloseBtn.hidden = false;
}
if (workSubtitle) {
workSubtitle.textContent = categorySubtitles[category] || defaultWorkSubtitle;
}
filterButtons.forEach((btn) => {
const isMatch = btn.dataset.category === category;
btn.classList.toggle("is-active", isMatch);
btn.setAttribute("aria-expanded", String(isMatch));
});
workCards.forEach((card) => {
card.classList.toggle("is-hidden", card.dataset.category !== category);
});
}
function closeWorkCategories() {
if (!workLauncher || !workGrid) return;
activeCategory = null;
workGrid.hidden = true;
workLauncher.hidden = false;
if (workCloseBtn) {
workCloseBtn.hidden = true;
}
if (workSubtitle) {
workSubtitle.textContent = defaultWorkSubtitle;
}
filterButtons.forEach((btn) => {
btn.classList.remove("is-active");
btn.setAttribute("aria-expanded", "false");
});
workCards.forEach((card) => {
card.classList.remove("is-hidden");
});
}
launcherButtons.forEach((btn) => {
btn.addEventListener("click", () => {
openWorkCategory(btn.dataset.category);
});
});
filterButtons.forEach((btn) => {
btn.addEventListener("click", () => {
const category = btn.dataset.category;
if (activeCategory === category) {
closeWorkCategories();
} else {
openWorkCategory(category);
}
});
});
if (workCloseBtn) {
workCloseBtn.addEventListener("click", closeWorkCategories);
}
navLinks.forEach((link) => {
link.addEventListener("click", () => {
const target = link.dataset.nav;
if (target === "work") {
revealWorkSection();
}
setActiveNav(target);
if (navToggle && navMenu) {
navToggle.setAttribute("aria-expanded", "false");
navMenu.classList.remove("is-open");
}
});
});
const prefersReducedMotion = window.matchMedia(
"(prefers-reduced-motion: reduce)"
).matches;
if (workSection) {
if (prefersReducedMotion || !("IntersectionObserver" in window)) {
revealWorkSection();
} else {
const workObserver = new IntersectionObserver(
(entries, observer) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
revealWorkSection();
observer.unobserve(entry.target);
}
});
},
{
threshold: 0.2,
rootMargin: "0px 0px -12% 0px"
}
);
workObserver.observe(workSection);
}
}
const homeSection = document.getElementById("home");
const aboutSection = document.getElementById("about");
const servicesSection = document.getElementById("services");
const contactSection = document.getElementById("contact");
function updateActiveNavOnScroll() {
if (!homeSection || !workSection) return;
const thresholdY = window.innerHeight * 0.45;
if (contactSection && contactSection.getBoundingClientRect().top <= thresholdY + 120) {
setActiveNav("contact");
} else if (servicesSection && servicesSection.getBoundingClientRect().top <= thresholdY) {
setActiveNav("services");
} else if (aboutSection && aboutSection.getBoundingClientRect().top <= thresholdY) {
setActiveNav("about");
} else if (workSection.getBoundingClientRect().top <= thresholdY) {
setActiveNav("work");
} else {
setActiveNav("home");
}
}
if (homeSection && workSection) {
window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
updateActiveNavOnScroll();
}
const scrollSections = [workSection, aboutSection, servicesSection, contactSection].filter(Boolean);
function assignStagger(selector, step, base = 0) {
document.querySelectorAll(selector).forEach((el, index) => {
el.style.setProperty("--anim-delay", `${(base + index * step).toFixed(2)}s`);
});
}
assignStagger(".work-launcher-item", 0.1, 0.08);
assignStagger(".about-story p", 0.07, 0.12);
assignStagger(".service-item", 0.07, 0.08);
assignStagger(".contact-icon-btn", 0.12, 0.2);
function revealSectionNow(section) {
if (!section) return;
section.classList.add("is-inview");
}
if (!prefersReducedMotion && "IntersectionObserver" in window && scrollSections.length) {
document.documentElement.classList.add("js-scroll-anim");
const sectionObserver = new IntersectionObserver(
(entries, observer) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
revealSectionNow(entry.target);
observer.unobserve(entry.target);
}
});
},
{
threshold: 0.12,
rootMargin: "0px 0px -8% 0px"
}
);
scrollSections.forEach((section) => sectionObserver.observe(section));
navLinks.forEach((link) => {
link.addEventListener("click", () => {
const targetId = link.dataset.nav;
const targetEl = document.getElementById(targetId);
if (targetEl) {
revealSectionNow(targetEl);
}
});
});
} else {
scrollSections.forEach(revealSectionNow);
}
const typedNameEl = document.getElementById("typed-name");
if (typedNameEl && !prefersReducedMotion) {
const word = typedNameEl.textContent.trim() || "Zei";
let charIndex = word.length;
let isDeleting = true;
const typeDelay = 170;
const deleteDelay = 110;
const holdFullDelay = 1600;
const holdEmptyDelay = 450;
function tickTypewriter() {
typedNameEl.textContent = charIndex > 0 ? word.slice(0, charIndex) : "\u200B";
let nextDelay = isDeleting ? deleteDelay : typeDelay;
if (!isDeleting && charIndex === word.length) {
isDeleting = true;
nextDelay = holdFullDelay;
} else if (isDeleting && charIndex === 0) {
isDeleting = false;
nextDelay = holdEmptyDelay;
} else {
charIndex += isDeleting ? -1 : 1;
}
setTimeout(tickTypewriter, nextDelay);
}
setTimeout(tickTypewriter, holdFullDelay);
}
const discordCopyBtn = document.getElementById("discord-copy-btn");
if (discordCopyBtn) {
let copyResetTimer;
discordCopyBtn.addEventListener("click", () => {
const username = discordCopyBtn.dataset.discord || "izohoh";
const showCopied = () => {
clearTimeout(copyResetTimer);
discordCopyBtn.dataset.tooltip = `Copied: ${username}`;
discordCopyBtn.classList.add("is-copied");
copyResetTimer = setTimeout(() => {
discordCopyBtn.dataset.tooltip = username;
discordCopyBtn.classList.remove("is-copied");
}, 1800);
};
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(username).then(showCopied).catch(showCopied);
} else {
showCopied();
}
});
}