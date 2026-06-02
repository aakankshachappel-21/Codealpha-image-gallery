const images = document.querySelectorAll(".image img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg =
document.querySelector(".lightbox-img");

const closeBtn =
document.querySelector(".close");

const prevBtn =
document.querySelector(".prev");

const nextBtn =
document.querySelector(".next");

let currentIndex = 0;

// Open Lightbox
images.forEach((img, index) => {

  img.addEventListener("click", () => {

    lightbox.style.display = "flex";

    lightboxImg.src = img.src;

    currentIndex = index;
  });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Next Image
nextBtn.addEventListener("click", () => {

  currentIndex++;

  if(currentIndex >= images.length){
    currentIndex = 0;
  }

  lightboxImg.src =
  images[currentIndex].src;
});

// Previous Image
prevBtn.addEventListener("click", () => {

  currentIndex--;

  if(currentIndex < 0){
    currentIndex = images.length - 1;
  }

  lightboxImg.src =
  images[currentIndex].src;
});

// Filter Buttons
const buttons =
document.querySelectorAll(".btn");

const galleryImages =
document.querySelectorAll(".image");

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    document
    .querySelector(".btn.active")
    .classList.remove("active");

    button.classList.add("active");

    const filter =
    button.getAttribute("data-filter");

    galleryImages.forEach((image) => {

      if(filter === "all"){

        image.style.display = "block";

      }else if(image.classList.contains(filter)){

        image.style.display = "block";

      }else{

        image.style.display = "none";
      }
    });
  });
});