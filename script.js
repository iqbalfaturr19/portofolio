// Year setup
document.querySelector("#year").textContent = new Date().getFullYear();

// Scroll-Spy and Active Link Handling for Floating Pill Navigation
const navItems = document.querySelectorAll(".floating-nav-item");
const sections = document.querySelectorAll("section[id]");

function updateScrollSpy() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navItems.forEach((item) => {
        if (item.getAttribute("data-section") === sectionId) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateScrollSpy);
window.addEventListener("load", updateScrollSpy);
updateScrollSpy();

