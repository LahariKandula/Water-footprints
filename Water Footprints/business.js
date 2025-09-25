document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  const sections = document.querySelectorAll(".slider section");
  const dotsContainer = document.getElementById("dots");

  let currentIndex = 0;

  // Generate dots dynamically
  sections.forEach((_, i) => {
    const dot = document.createElement("li");
    if (i === 0) dot.classList.add("selected");
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("li");

  function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach(dot => dot.classList.remove("selected"));
    dots[currentIndex].classList.add("selected");
  }

  document.querySelector(".arrow.left").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + sections.length) % sections.length;
    updateSlider();
  });

  document.querySelector(".arrow.right").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % sections.length;
    updateSlider();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateSlider();
    });
  });
});
