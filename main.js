'use strict'
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
const cursor = $(".cursor");
document.onmousemove = function (e) {
  cursor.style.top = `${e.clientY}px`;
  cursor.style.left = `${e.clientX}px`;
};

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides((slideIndex += n));
}

function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let i;
  let slides = $$(".slides");
  let dots = $$(".dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

window.plusSlides = plusSlides
window.currentSlide = currentSlide
window.showSlides = showSlides
const uploadBox = $("#uploadBox");
const imageInput = $("#imageInput");
const preview = $("#preview");
const detectBtn = $("#detectBtn");
const result = $("#result");

uploadBox.onclick = () => imageInput.click();

imageInput.onchange = async () => {
  const file = imageInput.files[0];
  if (!file) return;
  await init()
  preview.src = URL.createObjectURL(file);
  preview.onload = async () => {
    const prediction = await model.predict(preview)
    window.prediction = prediction
    let obj = prediction.reduce((max, cur) =>
        cur.probability > max.probability ? cur : max
    )
    result.innerHTML = obj.className
    
  }
  preview.style.display = "block";
  result.textContent = "";
};


const baseURL = "./model/";

let model, maxPredictions;

async function init() {
  const modelURL = baseURL + "model.json";
  const metadataURL = baseURL + "metadata.json";

  model = await tmImage.load(modelURL, metadataURL);
  maxPredictions = model.getTotalClasses();
}