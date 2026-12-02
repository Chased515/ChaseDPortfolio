
const experiences = [
  {
    title: "CAD Intern",
    company: "Johnson Atelier",
    dates: "Summer 2026",
    category: "Internship",
    description: "Add a description of your position, responsibilities, contributions, and accomplishments here.",
    cardImage: "files/images/DigitalDesign/JohnsonA.jpg",
    images: [
      "files/images/DigitalDesign/HandScan02_Polyworks_1.png",
      "files/images/DigitalDesign/Paperless_Web_BLUR.png",
      "files/images/DigitalDesign/ResinPrep.png",
      "files/images/DigitalDesign/TikiScan_Prep_Blender.png",
      "files/images/DigitalDesign/TikiScan_Prep_Orca.png",
      "files/images/DigitalDesign/Wall_Sculpt_Blender.png",
      "files/images/DigitalDesign/Website_VSC.png"
    ]
  },
  {
    title: "3D Character Rigger",
    company: "David Zweig",
    dates: "Oct - Feb 2026",
    category: "Client projects",
    description: "Describe the creative work, digital projects, and skills developed during this position.",
    cardImage: "files/images/DigitalDesign/davidzweig.jpg",
    images: [
      "files/images/DigitalDesign/Skid.png",
    ]
  },
  {
    title: "3D Mesh Modeler",
    company: "Fortuna Interactive",
    dates: "May - Oct 2023",
    category: "Freelance work",
    description: "Describe your professional contributions, collaboration, and completed work.",
    cardImage: "files/images/DigitalDesign/FIS.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const $ = selector => document.querySelector(selector);
  const gallery = $("#experience-carousel");
  const grid = $("#experience-grid");
  const count = $("#experience-count");
  const modal = $("#experience-modal");
  const modalTitle = $("#modal-title");
  const modalDescription = $("#modal-description");
  const modalImage = $("#artwork-modal-image");
  const modalPrev = $("#modal-image-prev");
  const modalNext = $("#modal-image-next");
  const leftArrow = $(".gallery-arrow-left");
  const rightArrow = $(".gallery-arrow-right");

  if (!gallery || !grid) {
    console.warn("Digital Design: Carousel or experience grid was not found.");
    return;
  }

  const getImages = experience => experience.images || [];

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  let currentExperience = 0;
  let currentImage = 0;

  function createCarouselCard(experience, experienceIndex, imageIndex) {
    const card = make("button", "project-card");
    const image = make("img");
    const caption = make("span", "project-caption", experience.title.toUpperCase());

    card.type = "button";
    card.dataset.index = experienceIndex;
    card.dataset.imageIndex = imageIndex;
    card.setAttribute("aria-label", `View image ${imageIndex + 1} of ${experience.title} at ${experience.company}`);

    image.src = experience.images[imageIndex];
    image.alt = `${experience.title} - Image ${imageIndex + 1}`;
    image.loading = "eager";
    image.decoding = "async";

    card.append(image, caption);
    return card;
  }

  function createGridCard(experience, index) {
    const card = make("button", "project-list-card");
    const imageContainer = make("div", "project-image");
    const image = make("img");
    const info = make("div", "project-card-info");
    const top = make("div", "project-card-top");
    const bottom = make("div", "project-card-bottom");
    const arrow = make("span", "project-card-arrow", "↗");

    card.type = "button";
    card.dataset.index = index;
    card.setAttribute("aria-label", `Explore ${experience.title} at ${experience.company}`);

    image.src = experience.cardImage || getImages(experience)[0] || "";
    image.alt = `${experience.title} at ${experience.company}`;
    image.loading = "lazy";
    image.decoding = "async";
    imageContainer.append(image);

    top.append(
      make("span", "project-card-category", experience.category),
      make("span", "project-card-year", experience.dates)
    );

    arrow.setAttribute("aria-hidden", "true");
    bottom.append(
      make("span", "project-card-link", "EXPLORE EXPERIENCE"),
      arrow
    );

    info.append(
      top,
      make("h3", "project-card-title", experience.title),
      make("p", "project-card-description", experience.company),
      make("p", "project-card-description", experience.description),
      bottom
    );

    card.append(imageContainer, info);
    return card;
  }

  function renderExperiences() {
    const carouselCards = experiences.flatMap((experience, index) =>
      getImages(experience).map((_, imageIndex) =>
        createCarouselCard(experience, index, imageIndex)
      )
    );

    gallery.replaceChildren(...carouselCards);
    grid.replaceChildren(...experiences.map(createGridCard));

    if (count) {
      count.textContent = `${String(experiences.length).padStart(2, "0")} EXPERIENCES`;
    }
  }

  function updateModal() {
    const experience = experiences[currentExperience];
    const images = getImages(experience);
    const path = images[currentImage];

    if (modalTitle) modalTitle.textContent = experience.title;

    if (modalDescription) {
      modalDescription.textContent =
        `${experience.company} | ${experience.dates}\n\n${experience.category}\n\n${experience.description}`;
    }

    if (modalImage) {
      modalImage.hidden = !path;
      modalImage.alt = path ? `${experience.title} - Image ${currentImage + 1}` : "";

      if (path) modalImage.src = path;
      else modalImage.removeAttribute("src");
    }

    if (modalPrev) modalPrev.hidden = images.length < 2;
    if (modalNext) modalNext.hidden = images.length < 2;
  }

  function openExperience(index, imageIndex = 0) {
    const experience = experiences[index];
    if (!experience || !modal) return;

    currentExperience = index;
    const images = getImages(experience);

    currentImage = images.length
      ? Math.min(Math.max(imageIndex, 0), images.length - 1)
      : 0;

    updateModal();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function changeModalImage(direction) {
    const images = getImages(experiences[currentExperience]);
    if (images.length < 2) return;

    currentImage = (currentImage + direction + images.length) % images.length;
    updateModal();
  }

  modalPrev?.addEventListener("click", () => changeModalImage(-1));
  modalNext?.addEventListener("click", () => changeModalImage(1));

  document.querySelectorAll("[data-close-modal]").forEach(button =>
    button.addEventListener("click", closeModal)
  );

  function handleCardClick(event) {
    const card = event.target.closest(".project-card, .project-list-card");
    if (!card || !event.currentTarget.contains(card)) return;

    const index = Number(card.dataset.index);

    if (Number.isInteger(index)) {
      openExperience(index, Number(card.dataset.imageIndex || 0));
    }
  }

  gallery.addEventListener("click", handleCardClick);
  grid.addEventListener("click", handleCardClick);

  document.addEventListener("keydown", event => {
    if (!modal?.classList.contains("is-open")) return;

    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") changeModalImage(-1);
    if (event.key === "ArrowRight") changeModalImage(1);
  });

  renderExperiences();
  if (!gallery.children.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const originalCards = [...gallery.children];
  const cloneSets = [];

  let position = 0;
  let speed = 30;
  let direction = -1;
  let animationFrame = null;
  let previousTime = null;
  let loopWidth = 0;
  let resizeFrame = null;

  function renderGallery() {
    gallery.style.transform = `translate3d(${-position}px, 0, 0)`;
  }

  function createCloneSet() {
    const clones = originalCards.map(card => {
      const clone = card.cloneNode(true);

      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("tabindex", "-1");
      clone.dataset.clone = "true";

      gallery.append(clone);
      return clone;
    });

    cloneSets.push(clones);
  }

  function measureGallery() {
    if (!cloneSets.length || !originalCards.length) return;

    loopWidth =
      cloneSets[0][0].getBoundingClientRect().left -
      originalCards[0].getBoundingClientRect().left;

    if (loopWidth <= 0) return;

    position = ((position % loopWidth) + loopWidth) % loopWidth;
    renderGallery();
  }

  function fillGallery() {
    measureGallery();
    if (loopWidth <= 0) return;

    let safety = 0;

    while (
      gallery.scrollWidth < window.innerWidth + loopWidth &&
      safety++ < 20
    ) {
      createCloneSet();
    }

    measureGallery();
  }

  function animateGallery(timestamp) {
    if (previousTime === null) previousTime = timestamp;

    const delta = Math.min((timestamp - previousTime) / 1000, 0.05);
    previousTime = timestamp;

    if (loopWidth > 0) {
      position = (position + direction * speed * delta + loopWidth) % loopWidth;
      renderGallery();
    }

    animationFrame = requestAnimationFrame(animateGallery);
  }

  function startGallery() {
    if (reduceMotion || animationFrame !== null) return;

    previousTime = null;
    animationFrame = requestAnimationFrame(animateGallery);
  }

  function waitForImages() {
    return Promise.all([...gallery.querySelectorAll("img")].map(image => {
      if (image.complete) return Promise.resolve();

      return new Promise(resolve => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
    }));
  }

  waitForImages().then(() => {
    if (!gallery.isConnected) return;

    createCloneSet();
    fillGallery();
    startGallery();
  });

  window.addEventListener("resize", () => {
    if (resizeFrame !== null) cancelAnimationFrame(resizeFrame);

    resizeFrame = requestAnimationFrame(() => {
      fillGallery();
      resizeFrame = null;
    });
  });

  function setupArrow(button, newDirection) {
    if (!button) return;

    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      direction = newDirection;
      speed = 180;
      button.setPointerCapture?.(event.pointerId);
    });

    const stop = () => speed = 30;

    ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach(type =>
      button.addEventListener(type, stop)
    );
  }

  setupArrow(leftArrow, -1);
  setupArrow(rightArrow, 1);
});
