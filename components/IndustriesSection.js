/* ═══════════════════════════════════════════════
   COMPONENT: IndustriesSection
   ═══════════════════════════════════════════════ */
export function IndustriesSection() {
  const industries = [
    { name: 'SaaS', label: 'Software Companies' },
    { name: 'Finance', label: 'Banking & FinTech' },
    { name: 'E-commerce', label: 'Retail & Commerce' },
    { name: 'Healthcare', label: 'Health & MedTech' },
    { name: 'Logistics', label: 'Supply Chain' },
    { name: 'Agencies', label: 'Creative & Digital' },
    { name: 'Startups', label: 'Growth-stage Cos' },
    { name: 'Enterprise', label: 'Large Corporations' },
  ];

  return `
  <section class="section section--alt" id="industries" aria-labelledby="industries-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">Who We Serve</span>
      <h2 class="section-title reveal reveal-delay-1" id="industries-title">
        Built for every industry,<br>
        <span class="gradient-text">engineered for every scale</span>
      </h2>
      <p class="section-subtitle reveal reveal-delay-2">
        From early-stage startups to global enterprises — our systems adapt to your sector's unique demands.
      </p>

      <div class="industries__grid" role="list" aria-label="Industries served">
        ${industries.map((ind, i) => `
          <div class="industry-card reveal reveal-delay-${(i % 4) + 1}" role="listitem">
            <div class="industry-card__indicator" aria-hidden="true"></div>
            <span class="industry-card__name">${ind.name}</span>
            <span class="industry-card__label">${ind.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
