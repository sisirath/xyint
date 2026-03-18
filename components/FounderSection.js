/* ═══════════════════════════════════════════════
   COMPONENT: FounderSection
   ═══════════════════════════════════════════════ */
export function FounderSection() {
  const founders = [
    {
      initial: 'A',
      name: 'Founder Name',
      role: 'AI Systems Architect',
      bio: 'A seasoned AI engineer with deep expertise in building scalable intelligent systems. Previously led AI initiatives at top-tier technology organizations across three continents.',
    },
    {
      initial: 'B',
      name: 'Founder Name',
      role: 'Workflow Engineer',
      bio: 'Operations automation specialist with a track record of deploying enterprise-grade workflow systems that reduce operational overhead by over 60% on average.',
    },
    {
      initial: 'C',
      name: 'Founder Name',
      role: 'Product Strategist',
      bio: 'Product and strategy leader who bridges the gap between cutting-edge AI capabilities and real-world business value creation for enterprise clients globally.',
    },
  ];

  return `
  <section class="section" id="team" aria-labelledby="founders-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">The Team</span>
      <h2 class="section-title reveal reveal-delay-1" id="founders-title">
        Built by practitioners,<br>
        <span class="gradient-text">not theorists</span>
      </h2>
      <p class="section-subtitle reveal reveal-delay-2">
        Our founding team brings decades of combined experience building production AI systems for organizations worldwide.
      </p>

      <div class="founders__grid" role="list" aria-label="Founding team">
        ${founders.map((f, i) => `
          <article class="founder-card reveal reveal-delay-${i + 1}" role="listitem">
            <div class="founder-card__avatar" aria-label="Founder photo placeholder">
              <span class="founder-card__initial">${f.initial}</span>
            </div>
            <h3 class="founder-card__name">${f.name}</h3>
            <div class="founder-card__role">${f.role}</div>
            <p class="founder-card__bio">${f.bio}</p>
          </article>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
