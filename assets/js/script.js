document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  const topBtn = document.getElementById("topBtn");
  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 500 ? "grid" : "none";
  });
  topBtn.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section, header");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => observer.observe(section));
});