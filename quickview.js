const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.gallery img');
const popup = document.getElementById('popup');
const popupImage = document.getElementById('popupImage');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');

thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('mouseover', () => {
    const newSrc = thumbnail.getAttribute('data-src');
    mainImage.src = newSrc;
    mainImage.alt = thumbnail.alt;
  });
});

mainImage.addEventListener('click', () => {
  popupImage.src = mainImage.src;
  popupImage.alt = mainImage.alt;
  popup.style.display = 'flex';
  overlay.style.display = 'block';
});

const closePopup = () => {
  popup.style.display = 'none';
  overlay.style.display = 'none';
};

overlay.addEventListener('click', closePopup);
closeBtn.addEventListener('click', closePopup);