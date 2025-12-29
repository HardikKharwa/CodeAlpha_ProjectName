const gallery = document.querySelector(".gallery");
const popup = document.getElementById("popup");
const selectedImage = document.querySelector(".selectedImage");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const closeBtn = document.querySelector(".close");
const filterButtons = document.querySelectorAll(".filters button");

let currentIndex = 0;

// Image data with categories
const images = [
  { id: 10, category: "nature" },
  { id: 11, category: "city" },
  { id: 12, category: "people" },
  { id: 13, category: "nature" },
  { id: 14, category: "city" },
  { id: 15, category: "people" },
  { id: 16, category: "nature" },
  { id: 17, category: "city" },
  { id: 18, category: "people" },
  { id: 19, category: "nature" }
];

let filteredImages = [...images];

// Load images
function loadGallery() {
  gallery.innerHTML = "";
  filteredImages.forEach((img, index) => {
    const image = document.createElement("img");
    image.src = `https://picsum.photos/id/${img.id}/400/300`;
    image.dataset.index = index;
    image.addEventListener("click", () => openPopup(index));
    gallery.appendChild(image);
  });
}

loadGallery();

// Open popup
function openPopup(index) {
  currentIndex = index;
  popup.style.display = "flex";
  updatePopup();
}

// Update popup image
function updatePopup() {
  selectedImage.src = `https://picsum.photos/id/${filteredImages[currentIndex].id}/800/600`;
}

// Navigation
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  updatePopup();
});

prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  updatePopup();
});

// Close popup
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// Filters
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    filteredImages =
      filter === "all"
        ? images
        : images.filter((img) => img.category === filter);

    loadGallery();
  });
});
