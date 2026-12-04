
/* ========================================
   ARTWORK EXPLORER GALLERY

   PROJECT DATA COMES FROM 3d-design.js.
   DO NOT ADD PROJECTS IN THIS FILE.
======================================== */


/* ========================================
   ELEMENTS
======================================== */

const explorerTiles = document.querySelectorAll(".explore-tile");

const categoryGallery = document.getElementById("category-gallery");
const artworkGrid = document.getElementById("artwork-grid");

const categoryTitle = document.getElementById("category-gallery-title");
const categoryCount = document.getElementById("category-gallery-count");

const backButton = document.getElementById("category-back");

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalImage = document.getElementById("artwork-modal-image");

const modalPrev = document.getElementById("modal-image-prev");
const modalNext = document.getElementById("modal-image-next");


/* ========================================
   SOFTWARE DISPLAY
======================================== */

// Create the software section beneath the modal description.
const modalPrograms = document.createElement("p");

modalPrograms.id = "modal-programs";
modalPrograms.className = "modal-programs";

if (modalDescription) {
    modalDescription.insertAdjacentElement("afterend", modalPrograms);
}


// Format project software names.
function getProjectPrograms(artwork) {

    if (!Array.isArray(artwork.programs)) {
        return [];
    }

    return artwork.programs.filter(program =>
        typeof program === "string" && program.trim() !== ""
    );

}


// Create separately styled Programs Used text.
function createProgramsElement(programList, className) {

    const programsElement = document.createElement("p");

    programsElement.className = className;

    const label = document.createElement("span");

    label.className = "programs-label";
    label.textContent = "Programs Used: ";

    const programNames = document.createElement("span");

    programNames.className = "programs-list";
    programNames.textContent = programList.join(" • ");

    programsElement.append(label, programNames);

    return programsElement;

}


/* ========================================
   MODAL IMAGE NAVIGATION
======================================== */

let currentArtworkCollection = [];
let currentArtworkIndex = 0;


function updateModalArtwork() {

    if (!currentArtworkCollection.length) return;

    const artwork = currentArtworkCollection[currentArtworkIndex];

    if (modalTitle) {
        modalTitle.textContent = artwork.title;
    }

    if (modalDescription) {
        modalDescription.textContent = artwork.description;
    }

    // Display software used in the selected project.
    if (modalPrograms) {

        const programs = getProjectPrograms(artwork);

        modalPrograms.innerHTML = "";

        if (programs.length) {

            const programsElement = createProgramsElement(
                programs,
                "modal-programs"
            );

            modalPrograms.replaceWith(programsElement);

            // Keep the reference to the current modal programs element.
            modalPrograms = programsElement;

            modalPrograms.style.display = "block";

        } else {

            modalPrograms.style.display = "none";

        }

    }

    if (modalImage) {

        modalImage.src = artwork.image;
        modalImage.alt = artwork.title;
        modalImage.style.display = "block";

    }


    // Hide arrows when there is only one image.
    const showArrows = currentArtworkCollection.length > 1;

    if (modalPrev) {
        modalPrev.style.display = showArrows ? "flex" : "none";
    }

    if (modalNext) {
        modalNext.style.display = showArrows ? "flex" : "none";
    }

}


function moveModalArtwork(direction) {

    if (!currentArtworkCollection.length) return;

    currentArtworkIndex += direction;

    // Loop back to the beginning or end.
    if (currentArtworkIndex < 0) {
        currentArtworkIndex = currentArtworkCollection.length - 1;
    }

    if (currentArtworkIndex >= currentArtworkCollection.length) {
        currentArtworkIndex = 0;
    }

    updateModalArtwork();

}


if (modalPrev) {

    modalPrev.addEventListener("click", () => {
        moveModalArtwork(-1);
    });

}


if (modalNext) {

    modalNext.addEventListener("click", () => {
        moveModalArtwork(1);
    });

}


/* ========================================
   MIX ARTWORK CATEGORIES

   ONLY USED FOR ALL WORKS.
   INDIVIDUAL COLLECTIONS STAY GROUPED.
======================================== */

function mixArtworkCategories(collections) {

    // Copy and shuffle each category.
    const categories = Object.entries(collections).map(
        ([category, projects]) => ({

            category,

            projects: [...projects].sort(
                () => Math.random() - 0.5
            )

        })
    );

    const mixedArtwork = [];

    let previousCategory = null;

    while (categories.some(group => group.projects.length > 0)) {

        // Find categories that still have projects,
        // excluding the category used last.
        let available = categories.filter(group =>
            group.projects.length > 0 &&
            group.category !== previousCategory
        );

        // If no other category remains, use what's left.
        if (!available.length) {

            available = categories.filter(
                group => group.projects.length > 0
            );

        }

        // Prioritize categories with the most remaining projects.
        available.sort((a, b) =>
            b.projects.length - a.projects.length
        );

        // Randomize categories with equal project counts.
        const largestCount = available[0].projects.length;

        const tiedCategories = available.filter(
            group => group.projects.length === largestCount
        );

        const selected = tiedCategories[
            Math.floor(Math.random() * tiedCategories.length)
        ];

        // Add one project from the selected category.
        const project = selected.projects.shift();

        mixedArtwork.push({
            ...project,
            category: selected.category
        });

        previousCategory = selected.category;

    }

    return mixedArtwork;

}


/* ========================================
   DISPLAY ARTWORK
======================================== */

function displayArtwork(category = "all") {

    if (!artworkGrid || !categoryTitle || !categoryCount) return;

    // Read the master project collection from 3d-design.js.
    const collections = window.artworkCollections;

    if (!collections) {

        console.error(
            "Artwork collection not found. Check that 3d-design.js loads before artwork-gallery.js."
        );

        return;

    }


    // Mix categories ONLY when ALL WORKS is selected.
    // Individual collections retain their original order.
    const artworks = category === "all"
        ? mixArtworkCategories(collections)
        : (collections[category] || []);


    const selectedTile = document.querySelector(
        `.explore-tile[data-category="${category}"]`
    );


    categoryTitle.textContent = selectedTile
        ? selectedTile.querySelector(".tile-title").textContent
        : "ALL WORKS";


    categoryCount.textContent = `${artworks.length} PROJECTS`;

    artworkGrid.innerHTML = "";


    /* ========================================
       CREATE ARTWORK CARDS
    ======================================== */

    artworks.forEach((artwork, index) => {

        const card = document.createElement("button");

        card.className = "artwork-card";
        card.type = "button";


        const image = document.createElement("img");

        image.src = artwork.image;
        image.alt = artwork.title;
        image.loading = "lazy";


        const info = document.createElement("div");

        info.className = "artwork-card-info";


        const heading = document.createElement("h3");

        heading.textContent = artwork.title;


        const description = document.createElement("p");

        description.textContent = artwork.description;


        // SOFTWARE USED
        const projectPrograms = getProjectPrograms(artwork);

        info.append(heading, description);

        // Only show the software label when programs exist.
        if (projectPrograms.length) {

            const programs = createProgramsElement(
                projectPrograms,
                "artwork-card-programs"
            );

            info.appendChild(programs);

        }

        card.append(image, info);


        /* ========================================
           OPEN ARTWORK MODAL
        ======================================== */

        card.addEventListener("click", () => {

            if (!modal || !modalTitle || !modalDescription || !modalImage) {
                return;
            }

            // Store the currently displayed artwork collection.
            currentArtworkCollection = artworks;
            currentArtworkIndex = index;

            updateModalArtwork();


            modal.classList.add("is-open");
            modal.setAttribute("aria-hidden", "false");

            document.body.classList.add("modal-open");

        });


        artworkGrid.appendChild(card);

    });


    /* ========================================
       CATEGORY ACTIVE STATES
    ======================================== */

    if (categoryGallery) {
        categoryGallery.classList.add("is-active");
    }


    explorerTiles.forEach(tile => {

        tile.classList.toggle(
            "is-active",
            tile.dataset.category === category
        );

        tile.setAttribute(
            "aria-pressed",
            tile.dataset.category === category ? "true" : "false"
        );

    });

}


/* ========================================
   SWITCH TOPICS
======================================== */

explorerTiles.forEach(tile => {

    tile.addEventListener("click", () => {

        displayArtwork(tile.dataset.category);

    });

});


/* ========================================
   BACK TO TOPICS
======================================== */

if (backButton) {

    backButton.addEventListener("click", () => {

        document.querySelector(".project-explorer")?.scrollIntoView({

            behavior: "smooth",
            block: "start"

        });

    });

}


/* ========================================
   CLOSE PROJECT MODAL
======================================== */

function closeArtworkModal() {

    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");


    currentArtworkCollection = [];
    currentArtworkIndex = 0;

    document.body.classList.remove("modal-open");

}


document.querySelectorAll("[data-close-modal]").forEach(button => {

    button.addEventListener("click", closeArtworkModal);

});


/* ========================================
   KEYBOARD NAVIGATION
======================================== */

document.addEventListener("keydown", event => {

    if (!modal || !modal.classList.contains("is-open")) return;

    if (!currentArtworkCollection.length) return;

    if (event.key === "ArrowLeft") {
        moveModalArtwork(-1);
    }

    if (event.key === "ArrowRight") {
        moveModalArtwork(1);
    }

    if (event.key === "Escape") {
        closeArtworkModal();
    }

});


/* ========================================
   INITIALIZE — SHOW ALL WORKS
======================================== */

displayArtwork("all");
