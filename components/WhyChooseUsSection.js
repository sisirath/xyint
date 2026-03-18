/* ═══════════════════════════════════════════════
   COMPONENT: WhyChooseUsSection
   ═══════════════════════════════════════════════ */
export function WhyChooseUsSection() {
  const advantages = [
    {
      title: 'Deep Domain Expertise',
      desc: 'Years of hands-on experience building production AI systems across industries — not just theory, but real-world automation at scale.',
    },
    {
      title: 'Custom Architectures',
      desc: 'No cookie-cutter templates. Every system is architected from first principles to fit your specific operational context.',
    },
    {
      title: 'Vendor-Agnostic AI',
      desc: 'We work with all major AI providers and remain model-agnostic — your infrastructure adapts as the market evolves.',
    },
    {
      title: 'Enterprise-Grade Systems',
      desc: 'Built with security, scalability, and compliance at the core. Production-ready systems that meet enterprise standards from day one.',
    },
    {
      title: 'Automation-First Mindset',
      desc: 'Every recommendation we make is optimized for maximum automation. We identify opportunities humans often miss.',
    },
    {
      title: 'Long-term Partnership',
      desc: 'We build relationships, not just systems. Our team becomes an extension of yours, supporting and evolving your automation stack continuously.',
    },
  ];

  return `
  <section class="section section--alt" id="about" aria-labelledby="why-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">Why XY Intelligence</span>
      <h2 class="section-title reveal reveal-delay-1" id="why-title">
        The partner that<br>
        <span class="gradient-text">enterprises trust</span>
      </h2>
      <p class="section-subtitle reveal reveal-delay-2">
        What separates XY Intelligence from generic agencies and off-the-shelf automation tools.
      </p>

      <div class="why__grid" role="list" aria-label="Company advantages">
        ${advantages.map((a, i) => `
          <div class="why-card reveal reveal-delay-${(i % 3) + 1}" role="listitem">
            <div class="why-card__index" aria-hidden="true">0${i + 1}</div>
            <h3 class="why-card__title">${a.title}</h3>
            <p class="why-card__desc">${a.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
