const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const copyBtn = document.getElementById("copyBtn");
const contractText = document.getElementById("contractText");
const memeGallery = document.getElementById("memeGallery");
const galleryModal = document.getElementById("galleryModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");

const memeImages = [
  ...Array.from({ length: 24 }, function (_, index) {
    return index + 1 + ".png";
  }),
  ...Array.from({ length: 24 }, function (_, index) {
    return index + 25 + ".jpeg";
  }),
];

menuBtn?.addEventListener("click", function () {
  navLinks?.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks?.classList.remove("active");
  });
});

copyBtn?.addEventListener("click", function () {
  const text = contractText?.textContent.trim() || "";

  navigator.clipboard.writeText(text).then(function () {
    copyBtn.textContent = "Copied";

    setTimeout(function () {
      copyBtn.textContent = "Copy";
    }, 1400);
  });
});

function closeGalleryModal() {
  if (!galleryModal || !modalImage) {
    return;
  }

  galleryModal.classList.remove("active");
  modalImage.src = "";
  modalImage.alt = "";
}

memeImages.forEach(function (fileName, index) {
  if (!memeGallery) {
    return;
  }

  const card = document.createElement("button");
  const image = document.createElement("img");

  card.className = "gallery-card reveal";
  card.type = "button";
  image.src = "meme/" + encodeURIComponent(fileName);
  image.alt = "Pegeon meme " + (index + 1);
  image.loading = "lazy";

  card.appendChild(image);
  memeGallery.appendChild(card);

  card.addEventListener("click", function () {
    if (!galleryModal || !modalImage) {
      return;
    }

    modalImage.src = image.src;
    modalImage.alt = image.alt;
    galleryModal.classList.add("active");
  });
});

modalClose?.addEventListener("click", closeGalleryModal);

galleryModal?.addEventListener("click", function (event) {
  if (event.target === galleryModal) {
    closeGalleryModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && galleryModal?.classList.contains("active")) {
    closeGalleryModal();
  }
});

function revealOnScroll() {
  document.querySelectorAll(".reveal").forEach(function (item) {
    const windowHeight = window.innerHeight;
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < windowHeight - 100) {
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
