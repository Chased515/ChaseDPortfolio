
/* ========================================
   GAME DESIGN PROJECT DATA
======================================== */

const projects = [
  {
    title: "FLIPSIGHT",
    year: "2026",
    category: "Environment Design",
    description:
      "A futuristic gameplay experience featuring interactive systems and fast-paced mechanics.",
    image: "files/images/GameDesign/FlipSight.png",
    page: "game-htmls/flipsight.html",

    overview:
      "FLIPSIGHT is a futuristic game project exploring environmental design, interactive systems, and player experience.",

    role: [
      "Add your specific responsibilities on FLIPSIGHT.",
      "Describe the environments, assets, or systems you personally developed."
    ],

    development: [
      "Describe your development process.",
      "Explain how you approached the environment design and gameplay elements."
    ],

    tools: ["Add software and tools used"],

    challenges: [
      "Describe a challenge you encountered during development.",
      "Explain how you approached solving it."
    ],

    gallery: []
  },

  {
    title: "One Candle Left",
    year: "2026",
    category: "FIRST PERSON SHOOTER",
    description:
      "An atmospheric environment featuring detailed landscapes and environmental storytelling.",
    image: "files/images/GameDesign/OneCandle.png",
    page: "game-htmls/onecandeleft.html",

    overview:
      "One Candle Left is a first-person shooter project focused on atmospheric environments and environmental storytelling.",

    role: [
      "Add your responsibilities on the project.",
      "Describe the environments, level design, or gameplay elements you contributed."
    ],

    development: [
      "Explain how you developed the environments.",
      "Describe your approach to atmosphere, lighting, and environmental storytelling."
    ],

    tools: ["Add software and tools used"],

    challenges: [
      "Describe a challenge encountered during development.",
      "Explain how you resolved it."
    ],

    gallery: []
  },

  {
    title: "Right Place, Wrong Person",
    year: "2026",
    category: "Puzzle Game",
    description:
      "Character concepts and visual assets created for a fictional game project.",
    image: "files/images/GameDesign/Right.png",
    page: "game-htmls/rpwp.html",

    overview:
      "Right Place, Wrong Person is a puzzle game project exploring character concepts, visual design, and interactive gameplay.",

    role: [
      "Add your specific responsibilities.",
      "Describe the characters, assets, or gameplay systems you created."
    ],

    development: [
      "Explain your design process.",
      "Describe how you developed the visual assets and game concepts."
    ],

    tools: ["Add software and tools used"],

    challenges: [
      "Describe a challenge encountered during development.",
      "Explain how you approached solving it."
    ],

    gallery: []
  },

  {
    title: "Something In The Light",
    year: "2024",
    category: "Gameplay Systems",
    description:
      "An experimental game mechanic focused on gravity manipulation and player movement.",
    image: "files/images/GameDesign/SITL.png",
    page: "game-htmls/sith.html",

    overview:
      "Something In The Light is an experimental gameplay project centered around gravity manipulation and player movement.",

    role: [
      "Describe your role in developing the gravity mechanics.",
      "List the gameplay systems and features you personally implemented."
    ],

    development: [
      "Explain how the gravity mechanics function.",
      "Describe how player movement and interactions were developed."
    ],

    tools: ["Add software and tools used"],

    challenges: [
      "Describe a technical or gameplay challenge.",
      "Explain how you tested and refined the mechanics."
    ],

    gallery: []
  },

  {
    title: "Yume Nikki GBC",
    year: "2024",
    category: "Console Demake",
    description:
      "A level design project exploring environmental layouts and player exploration.",
    image: "files/images/GameDesign/Yume.png",
    page: "game-htmls/yume.html",

    overview:
      "Yume Nikki GBC is a console demake project exploring how an existing game concept could be adapted to a Game Boy Color-inspired experience.",

    role: [
      "Describe your contributions to the demake.",
      "Explain your involvement in level design, visuals, and gameplay adaptation."
    ],

    development: [
      "Describe how you approached the Game Boy Color visual limitations.",
      "Explain how you developed the environments and player exploration."
    ],

    tools: ["Add software and tools used"],

    challenges: [
      "Describe the challenges of adapting the experience.",
      "Explain how you approached the technical or design limitations."
    ],

    gallery: []
  },

  {
    title: "Other Projects",
    year: "2023",
    category: "Assorted Games",
    description:
      "A collection of modular objects and visual assets designed for interactive environments.",
    image: "files/images/GameDesign/other.png",
    page: "game-htmls/other.html",

    overview:
      "A collection of smaller game development projects, experiments, and interactive design work.",

    role: [
      "Describe the projects included in this collection.",
      "Highlight your individual contributions to each project."
    ],

    development: [
      "Describe the different development processes and techniques explored.",
      "Highlight notable assets, mechanics, or experiments."
    ],

    tools: ["Add software and tools used"],

    challenges: [
      "Describe some of the challenges across these projects.",
      "Highlight what you learned from these experiences."
    ],

    gallery: []
  }
];


/* ========================================
   ELEMENT REFERENCES
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.getElementById("project-carousel");
  const projectGrid = document.getElementById("project-grid");
  const projectCount = document.getElementById("project-count");

  const leftArrow = document.querySelector(".gallery-arrow-left");
  const rightArrow = document.querySelector(".gallery-arrow-right");


  /* ========================================
     CAROUSEL CARD GENERATION
  ======================================== */

  function createCarouselCard(project) {

    const card = document.createElement("a");

    card.className = "project-card";
    card.href = project.page;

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


  /* ========================================
     PROJECT GRID CARD GENERATION
  ======================================== */

  function createGridCard(project) {

    const card = document.createElement("a");

    card.className = "project-list-card";
    card.href = project.page;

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

          <span class="project-card-category">
            ${project.category}
          </span>

          <span class="project-card-year">
            ${project.year}
          </span>

        </div>

        <h3 class="project-card-title">
          ${project.title}
        </h3>

        <p class="project-card-description">
          ${project.description}
        </p>

        <div class="project-card-bottom">

          <span class="project-card-link">
            EXPLORE PROJECT
          </span>

          <span class="project-card-arrow" aria-hidden="true">
            ↗
          </span>

        </div>

      </div>
    `;

    return card;
  }


  /* ========================================
     RENDER PROJECTS
  ======================================== */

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
     WAIT FOR IMAGES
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

    [
      "pointerup",
      "pointerleave",
      "pointercancel",
      "lostpointercapture"
    ].forEach(eventName => {

      button.addEventListener(eventName, () => {

        gallerySpeed = 30;

      });

    });

  }


  setupArrow(leftArrow, -1);
  setupArrow(rightArrow, 1);

});
