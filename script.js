const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const toast = document.getElementById("toast");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const worldName = "ZINWM10";
    try {
      await navigator.clipboard.writeText(worldName);
      showToast(`World "${worldName}" berhasil disalin.`);
    } catch (error) {
      showToast("Gagal menyalin. Silakan salin nama world secara manual.");
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
// EVENT IMAGE SLIDER

const slider = document.getElementById("eventSlider");

if (slider) {
  const track = slider.querySelector(".event-slider-track");
  const slides = slider.querySelectorAll(".event-slide");
  const dots = slider.querySelectorAll(".slider-dot");
  const prevBtn = slider.querySelector(".prev");
  const nextBtn = slider.querySelector(".next");

  let currentSlide = 0;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    track.style.transform =
      `translateX(-${currentSlide * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
  });

  nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
    });
  });
// TOUCH SWIPE SUPPORT

let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

slider.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;

  const swipeDistance = touchStartX - touchEndX;

  if (Math.abs(swipeDistance) > 50) {
    if (swipeDistance > 0) {
      showSlide(currentSlide + 1);
    } else {
      showSlide(currentSlide - 1);
    }
  }
}, { passive: true });
}
