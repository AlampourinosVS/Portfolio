// MENU TOGGLE (matches your HTML)
const menuBtn = document.getElementById('menu-btn');
const navbar = document.getElementById('navbar');
const icon = menuBtn.querySelector('i');

menuBtn.addEventListener('click', () => {

  navbar.classList.toggle('active');

  icon.classList.toggle('bx-menu');
  icon.classList.toggle('bx-x');
});

window.addEventListener('scroll', () => {

  navbar.classList.remove('active');

  icon.classList.add('bx-menu');
  icon.classList.remove('bx-x');
});


new Typed('.multiple-text', {
  strings: [
    'IT specialist (in the making)',
    'Physics Teacher (discontinued)',
    'Football Player',
    'Gamer',
    'DnD Player'
  ],
  typeSpeed: 80,
  backSpeed: 80,
  backDelay: 1200,
  loop: true
});
