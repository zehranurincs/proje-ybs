const lightbox = document.getElementById("typesImageLightbox");
const lightboxImage = document.getElementById("typesImageLightboxImage");
const closeButton = lightbox.querySelector(".types-image-lightbox-close");
const backdrop = lightbox.querySelector(".types-image-lightbox-backdrop");
const triggers = [...document.querySelectorAll(".photo-frame > img")];
let previousOverflow = "";
let activeTrigger = null;

function openImage(image) {
  if (!image || image.hidden) return;

  activeTrigger = image;
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  closeButton.focus();
}

function closeImage() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = previousOverflow;
  window.setTimeout(() => {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
  }, 220);
  if (activeTrigger) {
    activeTrigger.focus();
  }
  activeTrigger = null;
}

triggers.forEach((image) => {
  image.setAttribute("tabindex", "0");
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `${image.alt}. Enlarge image`);

  image.addEventListener("click", () => openImage(image));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      openImage(image);
    }
  });
});

closeButton.addEventListener("click", closeImage);
backdrop.addEventListener("click", closeImage);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeImage();
  }
});
