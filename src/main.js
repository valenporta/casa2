import { Navbar } from './components/Navbar.js';
import { ServicesPage } from './components/Services.js';
import { Footer } from './components/Footer.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="page-shell">
    ${Navbar()}
    ${ServicesPage()}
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
