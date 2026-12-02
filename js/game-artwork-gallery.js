
/* ========================================
   GAME DESIGN ARTWORK COLLECTION
======================================== */

const artworkCollections = [

  {
    title: "Gameplay Project",
    description: "A gameplay design project exploring mechanics, player interaction, and game systems.",
    image: "files/images/GameDesign/FlipSight.png"
  },
  {
    title: "Game Mechanics",
    description: "An exploration of interactive game mechanics and player experiences.",
    image: "files/images/GameDesign/OneCandle.png"
  },
  {
    title: "Game Environment",
    description: "A game environment project focused on level design, atmosphere, and world building.",
    image: "files/images/GameDesign/Environment_1.png"
  },
  {
    title: "Level Design",
    description: "A level design project exploring layout, navigation, and player progression.",
    image: "files/images/GameDesign/Level_1.png"
  },
  {
    title: "Character Design",
    description: "A character design project created for a game environment.",
    image: "files/images/GameDesign/Character_1.png"
  },
  {
    title: "Game Assets",
    description: "A collection of custom assets designed for use in interactive game worlds.",
    image: "files/images/GameDesign/Assets_1.png"
  }

];


/* ========================================
   ELEMENT REFERENCES
======================================== */

const explorerTiles = document.querySelectorAll(".explore-tile");

const categoryGallery = document.getElementById("category-gallery");
const artworkGrid = document.getElementById("artwork-grid");

const categoryTitle = document.getElementById("category-gallery-title");
const categoryCount = document.getElementById("category-gallery-count");

const backButton = document.getElementById("category-back");


/* ========================================
   DISPLAY ARTWORK
======================================== */

function displayArtwork() {

  if (!artworkGrid || !categoryTitle || !categoryCount) return;

  const artworks = artworkCollections;

  categoryTitle.textContent = "ALL WORKS";
  categoryCount.textContent = `${artworks.length} PROJECTS`;

  artworkGrid.innerHTML = "";


  /* ========================================
     CREATE ARTWORK CARDS
  ======================================== */

  artworks.forEach((artwork, index) => {

    const card = document.createElement("button");

    card.className = "artwork-card";
    card.type = "button";


    // Artwork image.
    const image = document.createElement("img");

    image.src = artwork.image;
    image.alt = artwork.title;
    image.loading = "lazy";


    // Artwork information.
    const info = document.createElement("div");

    info.className = "artwork-card-info";


    // Artwork heading.
    const heading = document.createElement("h3");

    heading.textContent = artwork.title;


    // Artwork description.
    const description = document.createElement("p");

    description.textContent = artwork.description;


    // Assemble card.
    info.append(heading, description);

    card.append(image, info);


    /* ========================================
       OPEN SHARED PROJECT MODAL
    ======================================== */

    card.addEventListener("click", () => {

      if (!window.GameDesignModal) return;

      window.GameDesignModal.openArtworkCollection(
        artworks,
        index
      );

    });


    artworkGrid.appendChild(card);

  });


  /* ========================================
     SHOW GALLERY
  ======================================== */

  if (categoryGallery) {
    categoryGallery.classList.add("is-active");
  }

}


/* ========================================
   BACK TO COLLECTIONS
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
   INITIALIZE — SHOW ALL WORKS
======================================== */

displayArtwork();
