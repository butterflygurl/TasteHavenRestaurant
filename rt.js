// Food Category Filter System
const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".food-item");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");

    items.forEach(item => {
      if (category === "all" || item.classList.contains(category)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});