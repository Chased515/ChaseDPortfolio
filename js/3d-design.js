
/* ========================================
   3D DESIGN MASTER PROJECT COLLECTION

   EDIT YOUR PROJECTS IN THIS FILE ONLY.
   BOTH GALLERIES USE THIS COLLECTION.
======================================== */


window.artworkCollections = {

  /* ========================================
     CHARACTER DESIGN
  ======================================== */

  characters: [

    {
      title: "Skidder",
      description: "A stylized character design featuring custom proportions, detailed modeling, and a distinctive visual personality.",
      image: "files/images/3DDesign/Skid.PNG"
    },

    {
      title: "Low-Poly Character",
      description: "A low-poly character sculpt exploring simplified geometry, stylized anatomy, and clean 3D forms.",
      image: "files/images/3DDesign/LPGirl.png"
    },

    {
      title: "Roxana",
      description: "A stylized 3D character featuring expressive design, unique proportions, and carefully developed forms.",
      image: "files/images/3DDesign/Rox.PNG"
    },

    {
      title: "High-Poly Character",
      description: "A detailed character modeling project focused on high-resolution sculpting, anatomy, and surface detail.",
      image: "files/images/3DDesign/HPGirl.PNG"
    }

  ],


  /* ========================================
     ENVIRONMENT DESIGN
  ======================================== */

  environment: [

    {
      title: "Earth",
      description: "A 3D environment project exploring planetary forms, surface details, and large-scale scene presentation.",
      image: "files/images/3DDesign/Earth.PNG"
    },

    {
      title: "Interior Modeling",
      description: "An architectural visualization project exploring structural design, spatial composition, and environmental modeling.",
      image: "files/images/3DDesign/flipsight.png"
    },

    {
      title: "Traincar Interior",
      description: "A detailed train interior modeling project exploring transportation design, interior structures, and mechanical components.",
      image: "files/images/3DDesign/Train.PNG"
    },

    {
      title: "Sci-Fi Scene",
      description: "A futuristic 3D environment exploring science-fiction architecture, mechanical structures, and detailed scene composition.",
      image: "files/images/3DDesign/Sci-Fi.png"
    },

    {
      title: "Canned Life",
      description: "A product and environment modeling exercise focused on proportions, cylindrical geometry, and clean object presentation.",
      image: "files/images/3DDesign/Can.PNG"
    },

    {
      title: "Environmental Scene",
      description: "A structural environment modeling project exploring architectural forms, construction elements, and geometric composition.",
      image: "files/images/3DDesign/Bridge.PNG"
    }

  ],


  /* ========================================
     PROPS & HARD SURFACE MODELING
  ======================================== */

  props: [

    {
      title: "Axe",
      description: "A detailed 3D weapon prop featuring modeled geometry, defined edges, and a distinctive silhouette.",
      image: "files/images/3DDesign/Axe.jpg"
    },

    {
      title: "Tiki",
      description: "A stylized island-inspired 3D asset featuring natural forms, decorative details, and distinctive visual design.",
      image: "files/images/3DDesign/Isle.PNG"
    },

    {
      title: "Bush",
      description: "A stylized vegetation modeling project focused on organic shapes, foliage design, and optimized low-poly assets.",
      image: "files/images/3DDesign/LeafbushLP.png"
    },

    {
      title: "Sci-Fi Trimsheet",
      description: "A futuristic hard-surface modeling project featuring mechanical forms, intricate geometry, and science-fiction design elements.",
      image: "files/images/3DDesign/Sci-fi-2.PNG"
    },

    {
      title: "MIDI Keyboard",
      description: "A detailed 3D mechanical modeling project showcasing custom-designed components and rendered hard-surface geometry.",
      image: "files/images/3DDesign/Chase_Midi_Render.jpg"
    },

    {
      title: "Bucket Bot",
      description: "A stylized mechanical robot design featuring a bucket-inspired form and custom modeled components.",
      image: "files/images/3DDesign/BucketBot.PNG"
    },

    {
      title: "Chesterfield Couch",
      description: "A 3D furniture modeling project exploring soft forms, proportions, and the construction of upholstered surfaces.",
      image: "files/images/3DDesign/couch.png"
    }

  ]

};


/* ========================================
   PAGE INITIALIZATION
======================================== */

document.addEventListener("DOMContentLoaded", () => {


  /* ========================================
     ELEMENT REFERENCES
  ======================================== */

  const gallery = document.querySelector(".three-d-gallery");

  const categoryButtons = document.querySelectorAll(".category-link");

  const modal = document.querySelector("#project-modal");
  const modalTitle = document.querySelector("#modal-title");
  const modalDescription = document.querySelector("#modal-description");
  const modalImage = document.querySelector("#artwork-modal-image");

  const closeButtons = document.querySelectorAll("[data-close-modal]");

  const leftArrow = document.querySelector(".gallery-arrow-left");
  const rightArrow = document.querySelector(".gallery-arrow-right");

  const modalPrev = document.querySelector("#modal-image-prev");
  const modalNext = document.querySelector("#modal-image-next");

  const explorerCount = document.querySelector("#explorer-count");


  /* ========================================
     PROJECT DATA HELPERS
  ======================================== */

  function getAllProjects() {

    return Object.entries(window.artworkCollections).flatMap(
      ([category, projects]) =>
        projects.map(project => ({
          ...project,
          category
        }))
    );

  }


  /* ========================================
     MIX PROJECT CATEGORIES

     SPREAD PROJECTS THROUGHOUT THE
     MAIN THREE-D GALLERY.
  ======================================== */

  function mixProjectsByCategory(projects) {

    // Separate projects into their categories.
    const categories = {};

    projects.forEach(project => {

      if (!categories[project.category]) {
        categories[project.category] = [];
      }

      categories[project.category].push(project);

    });


    // Shuffle projects inside each category.
    Object.values(categories).forEach(items => {

      for (let i = items.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [items[i], items[j]] = [items[j], items[i]];

      }

    });


    const categoryNames = Object.keys(categories);

    const mixedProjects = [];

    let previousCategory = null;


    // Distribute projects across categories.
    while (categoryNames.some(name => categories[name].length > 0)) {

      // Avoid using the same category twice consecutively.
      let available = categoryNames.filter(name =>
        categories[name].length > 0 &&
        name !== previousCategory
      );


      // Use remaining projects if only one category is left.
      if (!available.length) {

        available = categoryNames.filter(
          name => categories[name].length > 0
        );

      }


      // Prioritize categories with the most remaining projects.
      available.sort((a, b) =>
        categories[b].length - categories[a].length
      );


      // Randomize between equally sized categories.
      const largestCount = categories[available[0]].length;

      const tied = available.filter(
        name => categories[name].length === largestCount
      );

      const selected = tied[
        Math.floor(Math.random() * tied.length)
      ];


      // Add one project from the selected category.
      mixedProjects.push(categories[selected].shift());

      previousCategory = selected;

    }


    return mixedProjects;

  }


  /* ========================================
     UPDATE PROJECT COUNT
  ======================================== */

  function updateProjectCount() {

    const totalProjects = getAllProjects().length;

    if (explorerCount) {
      explorerCount.textContent = `${totalProjects} COLLECTIONS`;
    }

  }


  /* ========================================
     GENERATE MAIN PROJECT GALLERY

     PROJECTS ARE NOW MIXED INSTEAD
     OF BEING DISPLAYED BY CATEGORY.
  ======================================== */

  function generateMainGallery() {

    if (!gallery) return;

    // Mix characters, environments, and props.
    const projects = mixProjectsByCategory(getAllProjects());

    gallery.innerHTML = "";

    projects.forEach(project => {

      const card = document.createElement("button");

      card.className = "project-card";
      card.type = "button";

      card.dataset.category = project.category;
      card.dataset.title = project.title;
      card.dataset.description = project.description;

      const image = document.createElement("img");

      image.src = project.image;
      image.alt = project.title;

      const caption = document.createElement("span");

      caption.className = "project-caption";
      caption.textContent = project.title.toUpperCase();

      card.append(image, caption);

      gallery.appendChild(card);

    });

  }


  generateMainGallery();
  updateProjectCount();


  /* ========================================
     GALLERY SETUP
  ======================================== */

  let galleryPosition = 0;
  let gallerySpeed = 30;
  let direction = -1;
  let animationFrame = null;
  let previousTime = null;
  let loopWidth = 0;

  let originalCards = [];
  let cloneSets = [];

  if (gallery) {

    originalCards = Array.from(gallery.children);


    // Create a complete duplicate set.
    function createCloneSet() {

      const cloneSet = originalCards.map(card => {

        const clone = card.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("tabindex", "-1");
        clone.removeAttribute("id");

        gallery.appendChild(clone);

        return clone;

      });

      cloneSets.push(cloneSet);

    }


    // Create the first duplicate set.
    createCloneSet();


    // Measure the original set.
    function measureGallery() {

      const firstOriginal = originalCards.find(
        card => !card.hidden
      );

      if (!firstOriginal) return;

      const originalIndex = originalCards.indexOf(firstOriginal);

      const firstClone = cloneSets[0]?.[originalIndex];

      if (!firstClone || firstClone.hidden) return;

      loopWidth = firstClone.offsetLeft - firstOriginal.offsetLeft;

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


    // Wait for images before calculating the layout.
    const images = Array.from(gallery.querySelectorAll("img"));

    Promise.all(
      images.map(img => {

        if (img.complete) {
          return Promise.resolve();
        }

        return new Promise(resolve => {

          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });

        });

      })
    ).then(() => {

      fillGallery();
      startGallery();

    });


    window.addEventListener("resize", fillGallery);

  }


  /* ========================================
     GALLERY ARROW CONTROLS
  ======================================== */

  function setGalleryDirection(newDirection) {

    direction = newDirection;
    gallerySpeed = 180;

  }


  function resetGallerySpeed() {

    gallerySpeed = 30;

  }


  function setupArrow(button, newDirection) {

    if (!button) return;

    button.addEventListener("pointerdown", event => {

      event.preventDefault();

      setGalleryDirection(newDirection);

    });


    ["pointerup", "pointerleave", "pointercancel"].forEach(eventName => {

      button.addEventListener(eventName, resetGallerySpeed);

    });


    button.addEventListener("lostpointercapture", resetGallerySpeed);

  }


  // Left arrow moves gallery right.
  setupArrow(leftArrow, -1);

  // Right arrow moves gallery left.
  setupArrow(rightArrow, 1);


  /* ========================================
     CATEGORY FILTERS
  ======================================== */

  function filterGallery(filter) {

    if (!gallery) return;

    gallery.querySelectorAll(".project-card").forEach(card => {

      const category = card.dataset.category;

      card.hidden = (
        filter !== "all" &&
        category !== filter
      );

    });


    // Recalculate the loop after filtering.
    const oldWidth = loopWidth;

    measureGallery();

    const newWidth = loopWidth;

    if (oldWidth > 0 && newWidth > 0) {

      galleryPosition =
        (galleryPosition / oldWidth) * newWidth;

    }

    measureGallery();

    gallery.style.transform =
      `translate3d(${-galleryPosition}px, 0, 0)`;

  }


  categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

      categoryButtons.forEach(item => {
        item.classList.remove("is-active");
      });

      button.classList.add("is-active");

      filterGallery(button.dataset.filter);

    });

  });


  /* ========================================
     PROJECT MODAL
  ======================================== */

  function openModal(card) {

    if (!modal) return;

    const image = card.querySelector("img");

    if (modalTitle) {
      modalTitle.textContent = card.dataset.title || "Project";
    }

    if (modalDescription) {
      modalDescription.textContent =
        card.dataset.description || "Project details coming soon.";
    }

    if (modalImage && image) {

      modalImage.src = image.src;
      modalImage.alt = image.alt;
      modalImage.style.display = "block";

    }


    // Hide image navigation for main gallery projects.
    if (modalPrev) {
      modalPrev.style.display = "none";
    }

    if (modalNext) {
      modalNext.style.display = "none";
    }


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


  /* ========================================
     PROJECT CARD EVENTS
  ======================================== */

  if (gallery) {

    gallery.addEventListener("click", event => {

      const card = event.target.closest(".project-card");

      if (!card || !gallery.contains(card)) return;

      openModal(card);

    });

  }


  /* ========================================
     MODAL CLOSE EVENTS
  ======================================== */

  closeButtons.forEach(button => {

    button.addEventListener("click", closeModal);

  });


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeModal();
    }

  });


});
