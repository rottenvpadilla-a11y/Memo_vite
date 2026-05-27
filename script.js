const photos = [
  {
    src: new URL("./img/3d4c71f4-5825-4abb-8223-9b50b465b8e4.jpg", import.meta.url).href,
    caption: "A meal with family, the kind of memory that feels like home.",
  },
  {
    src: new URL("./img/c3ccf7cf-8b0b-4971-9445-84facf9656bc.jpg", import.meta.url).href,
    caption: "A moment kept close.",
  },
  {
    src: new URL("./img/7f90289e-1d3d-4292-9708-416eb5c2fa79.jpg", import.meta.url).href,
    caption: "Together in one frame.",
  },
  {
    src: new URL("./img/2738d3af-2dfe-467f-865d-a0cbf7b1a51a.jpg", import.meta.url).href,
    caption: "One of the days worth remembering.",
  },
  {
    src: new URL("./img/71724b55-812f-4815-a0c7-fa91f56f5fe2.jpg", import.meta.url).href,
    caption: "Family time that stays with us.",
  },
  {
    src: new URL("./img/75256d9d-1a6c-4a95-95d8-7e045d19dadf.jpg", import.meta.url).href,
    caption: "A small piece of the story.",
  },
  {
    src: new URL("./img/64996ba2-3192-4a3e-86b3-c8723ab684fc.jpg", import.meta.url).href,
    caption: "Remembering his presence.",
  },
  {
    src: new URL("./img/5913390b-1cc3-4fae-ab69-a085df89bdbf.jpg", import.meta.url).href,
    caption: "A photo full of feeling.",
  },
  {
    src: new URL("./img/8458e2de-1e43-4255-ac71-1f251e6073b4.jpg", import.meta.url).href,
    caption: "Another memory for Lolo.",
  },
  {
    src: new URL("./img/a504a757-cd74-458a-b750-7562cd3898f9.jpg", import.meta.url).href,
    caption: "The ordinary day made precious.",
  },
  {
    src: new URL("./img/acb4be5c-7c8e-4ba2-99fa-bc1ec2773854.jpg", import.meta.url).href,
    caption: "Held in the family album.",
  },
  {
    src: new URL("./img/37d3d5aa-9b20-42e0-92ec-f413726e10d3.jpg", import.meta.url).href,
    caption: "A quiet memory saved.",
  },
  {
    src: new URL("./img/14db59f8-fc4b-4c17-96eb-f23d50a686aa.jpg", import.meta.url).href,
    caption: "For Lolo, always remembered.",
  },
];

const galleryGrid = document.querySelector("#galleryGrid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
const closeLightbox = document.querySelector("#closeLightbox");
const prevPhoto = document.querySelector("#prevPhoto");
const nextPhoto = document.querySelector("#nextPhoto");

let activeIndex = 0;

photos.forEach((photo, index) => {
  const button = document.createElement("button");
  button.className = "photo-button";
  button.type = "button";
  button.setAttribute("aria-label", `Open memory photo ${index + 1}`);
  button.innerHTML = `
    <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
  `;
  button.addEventListener("click", () => openPhoto(index));
  galleryGrid.appendChild(button);
});

function openPhoto(index) {
  activeIndex = index;
  const photo = photos[activeIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.caption;
  lightboxCaption.textContent = photo.caption;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePhoto() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showPhoto(direction) {
  activeIndex = (activeIndex + direction + photos.length) % photos.length;
  openPhoto(activeIndex);
}

closeLightbox.addEventListener("click", closePhoto);
prevPhoto.addEventListener("click", () => showPhoto(-1));
nextPhoto.addEventListener("click", () => showPhoto(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closePhoto();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closePhoto();
  }

  if (event.key === "ArrowLeft") {
    showPhoto(-1);
  }

  if (event.key === "ArrowRight") {
    showPhoto(1);
  }
});
