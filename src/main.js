import { galleryData } from './galleryData.js';
import './styles/main.scss';

const categoryController = document.getElementById('category-controller');
const thumbnailGallery = document.getElementById('thumbnail-gallery');
const viewer = document.getElementById('viewer');
const description = document.getElementById('description');
const pagination = document.getElementById('pagination');

let currentSeries;
let currentSlide;

function displayGalleries() {
  galleryData.forEach((series) => {
    console.log(series);
    const btn = document.createElement('button');
    btn.innerText = series.title;
    btn.dataset.label = series.title;
    categoryController.appendChild(btn);
    btn.addEventListener('click', () => {
      const btns = document.querySelectorAll('button');
      btns.forEach((button) => {
        button.classList.remove('active');
      });
      currentSeries = series.title;
      setThumbnailGallery(currentSeries);
      setPagination(currentSeries);
      console.log(currentSeries);

      if (currentSeries == series.title) {
        btn.classList.add('active');
      }
    });
  });
}

function setThumbnailGallery(title) {
  const foundTitle = galleryData.find((gallery) => gallery.title === title);
  console.log(foundTitle.slides);
  thumbnailGallery.innerHTML = '';

  if (foundTitle) {
    foundTitle.slides.forEach((slide) => {
      const slot = document.createElement('div');
      slot.classList.add('slot');

      const thumbnail = document.createElement('img');
      thumbnail.classList.add('thumbnail');
      thumbnail.style.backgroundImage = slide.img;

      const title = document.createElement('h3');
      title.innerText = slide.title;

      slot.append(thumbnail);
      slot.append(title);

      slot.addEventListener('click', () => {
        const slots = document.querySelectorAll('.slot');

        slots.forEach((slot) => {
          slot.classList.remove('active');
        });
        currentSlide = slide.title;
        if (currentSlide == slide.title) {
          slot.classList.add('active');
          console.log(currentSeries + ' | ' + currentSlide);

          viewer.style.backgroundImage = slide.img;
          description.innerText = slide.description;
        }
        setPagination(foundTitle.title);
      });

      if (currentSlide == slide.title) {
        slot.classList.add('active');
        console.log(currentSeries + ' | ' + currentSlide);
      }

      thumbnailGallery.append(slot);
    });
  }
}

function setPagination(series) {
  pagination.innerHTML = '';

  const foundTitle = galleryData.find((gallery) => gallery.title === series);
  if (foundTitle) {
    foundTitle.slides.forEach((slide) => {
      const pageToken = document.createElement('div');
      pageToken.classList.add('page-indicator');
      pageToken.dataset.label = slide.title;

      pageToken.addEventListener('click', () => {
        currentSlide = pageToken.dataset.label;
        const pageTokens = document.querySelectorAll('.page-indicator');
        pageTokens.forEach((token) => {
          token.classList.remove('page-indicator-active');
        });

        if (pageToken.dataset.label == currentSlide) {
          pageToken.classList.add('page-indicator-active');
        }

        viewer.style.backgroundImage = slide.img;
        description.innerText = slide.description;
        setThumbnailGallery(foundTitle.title);
      });

      if (pageToken.dataset.label == currentSlide) {
        pageToken.classList.add('page-indicator-active');
      }
      pagination.appendChild(pageToken);
    });
  }
}

function setActive() {
  const foundTitle = galleryData.find((gallery) => gallery.title === title);
}

displayGalleries();
