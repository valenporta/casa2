import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { Services } from './components/Services.js';
import { Contact } from './components/Contact.js';
import { Footer } from './components/Footer.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="page-shell">
    ${Navbar()}
    ${Hero()}
    ${Services()}
    ${Contact()}
    ${Footer()}
  </main>
`;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.reveal').forEach((element) => {
  observer.observe(element);
});

document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
});
