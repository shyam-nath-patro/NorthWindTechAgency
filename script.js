const html = document.documentElement;
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const themeBtn = document.getElementById("themeToggle");

function setTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (theme === "dark") {
    themeIcon.className = "bi bi-sun-fill";
    themeLabel.textContent = "Light";
  } else {
    themeIcon.className = "bi bi-moon-stars-fill";
    themeLabel.textContent = "Dark";
  }
}

setTheme(localStorage.getItem("theme") || "dark");

themeBtn.addEventListener("click", () => {
  const newTheme = html.getAttribute("data-theme") === "dark"
    ? "light"
    : "dark";

  setTheme(newTheme);
});

const form = document.getElementById("contactForm");
const toast = document.getElementById("successToast");

const fields = [
  document.getElementById("fname"),
  document.getElementById("femail"),
  document.getElementById("fsubject"),
  document.getElementById("fmessage")
];

function showToast() {
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

form.addEventListener("submit", (e) => {

  e.preventDefault();

  let valid = true;

  fields.forEach(field => {

    if (field.value.trim() === "") {
      field.classList.add("is-invalid");
      valid = false;
    } else {
      field.classList.remove("is-invalid");
    }

  });

  if (!valid) return;

  form.reset();
  showToast();

});

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    const menu = document.getElementById("navMenu");

    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getInstance(menu)?.hide();
    }

  });

});
