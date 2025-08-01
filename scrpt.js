const filterButtons = document.querySelectorAll(".navbar li");
const images = document.querySelectorAll(".image");

function filterGallery(category) {
  images.forEach(img => {
    if (category === "all" || img.classList.contains(category)) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}
filterGallery("all");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.getAttribute("data-filter");
    filterGallery(category);
  });
});
