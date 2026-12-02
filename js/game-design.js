
/* ========================================
   GAME DESIGN PROJECT DATA
   Edit project information here.
======================================== */

const projects = [
  {
    title: "FLIPSIGHT",
    year: "2026",
    category: "Environment Design",
    description:
      "A futuristic gameplay experience featuring interactive systems and fast-paced mechanics.",
    image: "files/images/GameDesign/FlipSight.png"
  },
  {
    title: "One Candle Left",
    year: "2026",
    category: "FIRST PERSON SHOOTER",
    description:
      "An atmospheric environment featuring detailed landscapes and environmental storytelling.",
    image: "files/images/GameDesign/OneCandle.png"
  },
  {
    title: "Right Place, Wrong Person",
    year: "2026",
    category: "Puzzle game",
    description:
      "Character concepts and visual assets created for a fictional game project.",
    image: "files/images/GameDesign/Right.png"
  },
  {
    title: "Something In The Light",
    year: "2024",
    category: "Gameplay Systems",
    description:
      "An experimental game mechanic focused on gravity manipulation and player movement.",
    image: "files/images/GameDesign/SITL.png"
  },
  {
    title: "Yume Nikki GBC",
    year: "2024",
    category: "Console Demake",
    description:
      "A level design project exploring environmental layouts and player exploration.",
    image: "files/images/GameDesign/Yume.png"
  },
  {
    title: "Other Projects",
    year: "2023",
    category: "Assorted Assets",
    description:
      "A collection of modular objects and visual assets designed for interactive environments.",
    image: "files/images/GameDesign/other.png"
  }
];


/* ========================================
   ELEMENT REFERENCES
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("project-carousel");
  const projectGrid = document.getElementById("project-grid");
  const projectCount = document.getElementById("project-count");

  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalImage = document.getElementById("artwork-modal-image");

  const closeButtons = document.querySelectorAll("[data-close-modal]");
  const modalPrev = document.getElementById("modal-image-prev");
  const modalNext = document.getElementById("modal-image-next");

  const leftArrow = document.querySelector(".gallery-arrow-left");
  const rightArrow = document.querySelector(".gallery-arrow-right");


  /* ========================================
     PROJECT CARD GENERATION
======================================== */

  function createCarouselCard(project, index) {

    const card = document.createElement("button");

    card.type = "button";
    card.className = "project-card";
    card.dataset.index = index;

    card.setAttribute("aria-label", `View ${project.title}`);

    card.innerHTML = `
      <img
        src="${project.image}"
        alt="${project.title}"
        loading="lazy">

      <span class="project-caption">
        <span class="project-name">${project.title}</span>
        <span class="project-year">${project.year}</span>
      </span>
    `;

    return card;
  }


  function createGridCard(project, index) {

    const card = document.createElement("button");

    card.type = "button";
    card.className = "project-list-card";
    card.dataset.index = index;

    card.setAttribute("aria-label", `Explore ${project.title}`);

    card.innerHTML = `
      <div class="project-image">
        <img
          src="${project.image}"
          alt="${project.title}"
          loading="lazy">
      </div>

      <div class="project-card-info">

        <div class="project-card-top">
          <span class="project-card-category">${project.category}</span>
          <span class="project-card-year">${project.year}</span>
        </div>

        <h3 class="project-card-title">${project.title}</h3>

        <p class="project-card-description">
          ${project.description}
        </p>

        <div class="project-card-bottom">
          <span class="project-card-link">EXPLORE PROJECT</span>
          <span class="project-card-arrow" aria-hidden="true">↗</span>
        </div>

      </div>
    `;

    return card;
  }


  function renderProjects() {

    if (gallery) {
      gallery.replaceChildren(
        ...projects.map(createCarouselCard)
      );
    }

    if (projectGrid) {
      projectGrid.replaceChildren(
        ...projects.map(createGridCard)
      );
    }

    if (projectCount) {
      projectCount.textContent =
        `${String(projects.length).padStart(2, "0")} PROJECTS`;
    }

  }

  renderProjects();


  /* ========================================
     SHARED PROJECT MODAL
======================================== */

  let currentProjectIndex = 0;

  function openModal() {

    if (!modal) return;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

  }


  function updateModal() {

    const project = projects[currentProjectIndex];

    if (!project) return;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalImage.src = project.image;
    modalImage.alt = project.title;

    // The current projects each have one image.
    modalPrev.hidden = true;
    modalNext.hidden = true;

  }


  function openProject(index) {

    if (!projects[index] || !modal) return;

    currentProjectIndex = index;

    updateModal();
    openModal();

  }


  function closeModal() {

    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

  }


  // Shared modal API for other scripts if needed.
  window.GameDesignModal = {
    openProject,
    closeModal
  };


  /* ========================================
     PROJECT CARD EVENTS
======================================== */

  function handleProjectClick(event) {

    const card = event.target.closest(
      ".project-card, .project-list-card"
    );

    if (!card) return;

    // Ignore clicks outside the original carousel cards.
    const index = Number(card.dataset.index);

    if (!Number.isInteger(index)) return;

    openProject(index);

  }


  gallery?.addEventListener("click", handleProjectClick);
  projectGrid?.addEventListener("click", handleProjectClick);


  /* ========================================
     MODAL CLOSE EVENTS
======================================== */

  closeButtons.forEach(button => {
    button.addEventListener("click", closeModal);
  });


  document.addEventListener("keydown", event => {

    if (!modal?.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeModal();
    }

  });


  /* ========================================
     INFINITE CAROUSEL
======================================== */

  if (!gallery || !projects.length) return;

  let galleryPosition = 0;
  let gallerySpeed = 30;
  let direction = -1;

  let animationFrame = null;
  let previousTime = null;
  let loopWidth = 0;

  const originalCards = Array.from(gallery.children);
  const cloneSets = [];

  function createCloneSet() {

    const clones = originalCards.map(card => {

      const clone = card.cloneNode(true);

      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("tabindex", "-1");
      clone.dataset.clone = "true";

      gallery.appendChild(clone);

      return clone;

    });

    cloneSets.push(clones);

  }


  function measureGallery() {

    if (!cloneSets.length || !originalCards.length) return;

    const firstOriginal = originalCards[0];
    const firstClone = cloneSets[0][0];

    loopWidth =
      firstClone.getBoundingClientRect().left -
      firstOriginal.getBoundingClientRect().left;

    if (loopWidth <= 0) return;

    galleryPosition =
      ((galleryPosition % loopWidth) + loopWidth) % loopWidth;

    renderGallery();

  }


  function renderGallery() {

    gallery.style.transform =
      `translate3d(${-galleryPosition}px, 0, 0)`;

  }


  function fillGallery() {

    measureGallery();

    if (loopWidth <= 0) return;

    const requiredWidth = window.innerWidth + loopWidth;
    let safety = 0;

    while (
      gallery.scrollWidth < requiredWidth &&
      safety < 20
    ) {
      createCloneSet();
      safety++;
    }

    measureGallery();

  }


  function animateGallery(timestamp) {

    if (previousTime === null) {
      previousTime = timestamp;
    }

    const deltaTime = Math.min(
      (timestamp - previousTime) / 1000,
      0.05
    );

    previousTime = timestamp;

    if (loopWidth > 0) {

      galleryPosition += direction * gallerySpeed * deltaTime;

      galleryPosition =
        ((galleryPosition % loopWidth) + loopWidth) % loopWidth;

      renderGallery();

    }

    animationFrame = requestAnimationFrame(animateGallery);

  }


  function startGallery() {

    if (animationFrame !== null) return;

    previousTime = null;
    animationFrame = requestAnimationFrame(animateGallery);

  }


  /* ========================================
     WAIT FOR IMAGES BEFORE MEASURING
======================================== */

  function waitForImages() {

    const images = Array.from(gallery.querySelectorAll("img"));

    return Promise.all(
      images.map(image => {

        if (image.complete) {
          return Promise.resolve();
        }

        return new Promise(resolve => {

          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });

        });

      })
    );

  }


  waitForImages().then(() => {

    if (!gallery.isConnected) return;

    createCloneSet();
    fillGallery();
    startGallery();

  });


  /* ========================================
     RESIZE HANDLING
======================================== */

  let resizeFrame = null;

  window.addEventListener("resize", () => {

    if (resizeFrame !== null) {
      cancelAnimationFrame(resizeFrame);
    }

    resizeFrame = requestAnimationFrame(() => {
      fillGallery();
      resizeFrame = null;
    });

  });


  /* ========================================
     CAROUSEL ARROW CONTROLS
======================================== */

  function setupArrow(button, newDirection) {

    if (!button) return;

    button.addEventListener("pointerdown", event => {

      event.preventDefault();

      direction = newDirection;
      gallerySpeed = 180;

    });

    ["pointerup", "pointerleave", "pointercancel", "lostpointercapture"]
      .forEach(eventName => {

        button.addEventListener(eventName, () => {
          gallerySpeed = 30;
        });

      });

  }


  setupArrow(leftArrow, -1);
  setupArrow(rightArrow, 1);

});
