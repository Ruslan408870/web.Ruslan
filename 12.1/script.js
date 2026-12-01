const burgerBtn = document.getElementById('burgerBtn');
const menu = document.getElementById('menu');

burgerBtn.addEventListener('click', function () {
  menu.classList.toggle('show');
});

const slidesData = [
  {
    title: 'Lessons and insights <br><span>from 8 years</span>',
    desc: 'Where to grow your business as a photographer: site or social media?'
  },
 
];

function changeSlide(index) {
  const titleEl = document.getElementById('heroTitle');
  const descEl = document.getElementById('heroDesc');
  const dots = document.querySelectorAll('.dot');

  titleEl.innerHTML = slidesData[index].title;
  descEl.textContent = slidesData[index].desc;

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove('active');
  }
  dots[index].classList.add('active');
}

const subscribeForm = document.getElementById('subscribeForm');
const emailInput = document.getElementById('emailInput');

subscribeForm.addEventListener('submit', function (event) {
  event.preventDefault();
  alert('Спасибо за подписку! Мы отправили письмо на ' + emailInput.value);
  emailInput.value = '';
});