const services = [
  {
    title: 'Branding único',
    description: 'Construimos marcas inolvidables alineadas a tus valores y mercado.',
  },
  {
    title: 'Marketing digital',
    description: 'Gestionamos campañas integrales para amplificar tu crecimiento.',
  },
  {
    title: 'Diseño web',
    description: 'Creamos sitios visualmente atractivos que impulsan resultados.',
  },
];

function ServiceCard(service, index) {
  const reverse = index % 2 === 1;
  return `
    <article class="service-row reveal ${reverse ? 'service-row--reverse' : ''}">
      <div class="service-copy">
        <h2>${service.title}</h2>
        <p>${service.description}</p>
        <a class="pill-button pill-button--small" href="#contacto">Ver más</a>
      </div>
      <div class="service-image" aria-hidden="true"></div>
    </article>
  `;
}

export function Services() {
  return `
    <section class="services" id="servicios">
      ${services.map(ServiceCard).join('')}
    </section>
  `;
}
