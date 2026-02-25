const solutionChips = [
  'Diagnóstico y Estrategia',
  'Branding',
  'Gestión de Redes Sociales',
  'Diseño Web',
  'Marketing de Contenidos',
  'Publicidad Paga',
  'Optimización de Motores de Búsqueda',
  'Growth Marketing',
];

const tools = [
  'Google Analytics',
  'Google Ads',
  'Adobe Illustrator',
  'Meta',
  'LinkedIn',
  'Mailchimp',
  'Adobe Creative Cloud',
  'Canva',
  'Figma',
  'Trello',
  'WordPress',
  'Klaviyo',
  'Framer',
  'CapCut',
  'Notion',
  'Shopify',
  'Hostinger',
  'Webflow',
  'Gemini',
  'ChatGPT',
];

export function ServicesPage() {
  return `
    <section class="services-page" id="servicios">
      <section class="services-hero reveal" id="nosotros">
        <h1>Impulsando el crecimiento con <em>estrategias efectivas</em></h1>
      </section>

      <section class="section reveal">
        <h2>Nuestras soluciones</h2>
        <div class="chips-grid" role="list" aria-label="Lista de soluciones">
          ${solutionChips
            .map((item) => `<span class="chip" role="listitem">${item}</span>`)
            .join('')}
        </div>
      </section>

      <section class="section reveal">
        <h2>Nuestras metodologia</h2>
        <p class="methodology-copy">Combinamos investigación de mercado, análisis de datos y dirección creativa para construir estrategias accionables. Definimos objetivos claros, ejecutamos campañas de forma iterativa y optimizamos cada etapa para que tu marca crezca de manera sostenible y medible.</p>
        <a class="pill-button" href="#contacto">Trabajemos juntos</a>
      </section>

      <section class="section reveal">
        <h2>Nuestras herramientas</h2>
        <div class="tools-grid" aria-label="Herramientas de trabajo">
          ${tools.map((tool) => `<span class="tool">${tool}</span>`).join('')}
        </div>
      </section>

      <section class="section section--trusted reveal">
        <h2>Confian en nostras</h2>
      </section>
    </section>
  `;
}
