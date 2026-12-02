
/* ========================================
   EXPERIENCE TIMELINE INTERACTIONS
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  const experienceItems = document.querySelectorAll(".experience-item");
  const experienceToggles = document.querySelectorAll(".experience-toggle");

  if (!experienceItems.length || !experienceToggles.length) return;

  // Expand or collapse an experience card.
  function toggleExperience(selectedItem) {

    const isAlreadyActive = selectedItem.classList.contains("active");

    // Close all experience cards.
    experienceItems.forEach(item => {
      item.classList.remove("active");

      const button = item.querySelector(".experience-toggle");
      if (button) button.setAttribute("aria-expanded", "false");
    });

    // Open selected card if it wasn't already open.
    if (!isAlreadyActive) {
      selectedItem.classList.add("active");

      const button = selectedItem.querySelector(".experience-toggle");
      if (button) button.setAttribute("aria-expanded", "true");
    }
  }

  // Add click functionality to experience cards.
  experienceToggles.forEach(button => {
    button.addEventListener("click", () => {
      const selectedItem = button.closest(".experience-item");
      if (selectedItem) toggleExperience(selectedItem);
    });
  });

  // Synchronize initial expanded state.
  experienceItems.forEach(item => {
    const button = item.querySelector(".experience-toggle");

    if (button) {
      button.setAttribute(
        "aria-expanded",
        item.classList.contains("active") ? "true" : "false"
      );
    }
  });

});
