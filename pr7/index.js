window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');

  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
})


const hamburgerBtnOpen = document.querySelector('.hamburger__btn--open');
const hamburgerBtnClose = document.querySelector('.hamburger__btn--close');
const hamburgerMenu = document.querySelector('.hamburger__menu')

hamburgerBtnOpen.addEventListener('click', () => {
  hamburgerMenu.classList.add('visible');
})
hamburgerBtnClose.addEventListener('click', () => {
  hamburgerMenu.classList.remove('visible');
})


const slider = document.querySelector('.team__slider');
const content = document.querySelector('.team__slider-content');
const nextBtn = document.querySelector('.slider__next');
const prevBtn = document.querySelector('.slider__prev');
const slidesCount = document.querySelectorAll('.team__slider-item').length;
let currentPosition = 0;

nextBtn.addEventListener('click', () => {
  const visible = Math.floor(slider.offsetWidth / 216);
  if (currentPosition < slidesCount - visible) currentPosition++;
  content.style.transform = `translateX(-${currentPosition * 216}px)`;

  console.log(currentPosition);
  console.log(slidesCount);

  if (visible * 216 < slider.offsetWidth && currentPosition === slidesCount - 1) {
    console.log(22);
    content.style.transform = `translateX(-${currentPosition * 216 - (slider.offsetWidth - visible * 216) - 16}px)`;
  }
});

prevBtn.addEventListener('click', () => {
  if (currentPosition > 0) currentPosition--;
  content.style.transform = `translateX(-${currentPosition * 216}px)`;
});


const phoneField = document.querySelector(".feedback__field--phone");

phoneField.addEventListener('focus', (e) => {
  if (e.target.value === '') e.target.value = '+7 (';
})

phoneField.addEventListener('input', (e) => {
  if (e.inputType === 'deleteContentBackward') return;

  let value = e.target.value.replace(/\D/g, '');

  if (value.startsWith('7') || value.startsWith('8')) value = value.substring(1);

  let formatted = '+7 ('
  if (value.length > 0) formatted += value.slice(0, 3);
  if (value.length > 3) formatted += ') ' + value.slice(3, 6);
  if (value.length > 6) formatted += '-' + value.slice(6, 8);
  if (value.length > 8) formatted += '-' + value.slice(8, 10);
  if (value.length >= 11) formatted = formatted;
  e.target.value = formatted;
})