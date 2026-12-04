
/* ========================================
   GAME PROJECT DETAIL PAGE
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();

  const project = projects.find(item =>
    item.page.split("/").pop().toLowerCase() === currentPage
  );

  const content = document.getElementById("game-project-content");
  const notFound = document.getElementById("project-not-found");

  if (!project) {

    if (content) content.hidden = true;
    if (notFound) notFound.hidden = false;

    document.title = "Project Not Found | Portfolio";

    return;

  }


  /* ========================================
     PAGE TITLE
  ======================================== */

  document.title = `${project.title} | Game Design Portfolio`;


  /* ========================================
     PROJECT INFORMATION
  ======================================== */

  document.getElementById("project-title").textContent =
    project.title;

  document.getElementById("project-category").textContent =
    project.category;

  document.getElementById("project-description").textContent =
    project.description;

  document.getElementById("project-year").textContent =
    project.year;

  document.getElementById("project-overview").textContent =
    project.overview;


  /* ========================================
     HERO IMAGE
  ======================================== */

  const heroImage = document.getElementById("project-hero-image");

  heroImage.src = `../${project.image}`;
  heroImage.alt = `${project.title} project artwork`;


  /* ========================================
     GENERATE DETAIL LISTS
  ======================================== */

  function renderList(containerId, items) {

    const container = document.getElementById(containerId);

    container.replaceChildren();

    items.forEach((item, index) => {

      const entry = document.createElement("div");

      entry.className = "project-detail-item";

      const number = document.createElement("span");

      number.className = "project-detail-number";
      number.textContent = String(index + 1).padStart(2, "0");

      const description = document.createElement("p");

      description.textContent = item;

      entry.append(number, description);

      container.appendChild(entry);

    });

  }


  renderList("project-role", project.role);

  renderList("project-development", project.development);

  renderList("project-challenges", project.challenges);


  /* ========================================
     TOOLS & SOFTWARE
  ======================================== */

  const toolsContainer = document.getElementById("project-tools");

  toolsContainer.replaceChildren();

  project.tools.forEach(tool => {

    const tag = document.createElement("span");

    tag.className = "project-tool-tag";
    tag.textContent = tool;

    toolsContainer.appendChild(tag);

  });


  /* ========================================
     PROJECT GALLERY
  ======================================== */

  const gallery = document.getElementById("project-gallery");

  gallery.replaceChildren();

  const galleryImages = [
    project.image,
    ...project.gallery
  ];

  galleryImages.forEach((image, index) => {

    const figure = document.createElement("figure");

    figure.className = "project-gallery-item";

    const img = document.createElement("img");

    img.src = `../${image}`;
    img.alt = `${project.title} development image ${index + 1}`;
    img.loading = "lazy";

    figure.appendChild(img);

    gallery.appendChild(figure);

  });

});
