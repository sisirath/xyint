/* ═══════════════════════════════════════════════
   COMPONENT: ServicesSection
   ═══════════════════════════════════════════════ */

const serviceIcons = [
  // AI Automation — neural nodes
  `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="4" cy="11" r="2"/>
    <circle cx="18" cy="5" r="2"/>
    <circle cx="18" cy="17" r="2"/>
    <line x1="6" y1="11" x2="16" y2="6"/>
    <line x1="6" y1="11" x2="16" y2="16"/>
    <line x1="18" y1="7" x2="18" y2="15"/>
  </svg>`,
  // Workflow — sequential nodes
  `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="1" y="7.5" width="5.5" height="7" rx="1.5"/>
    <rect x="8.25" y="7.5" width="5.5" height="7" rx="1.5"/>
    <rect x="15.5" y="7.5" width="5.5" height="7" rx="1.5"/>
    <line x1="6.5" y1="11" x2="8.25" y2="11"/>
    <line x1="13.75" y1="11" x2="15.5" y2="11"/>
  </svg>`,
  // API Integration — plug / connection
  `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="1" y="7" width="7" height="8" rx="1.5"/>
    <rect x="14" y="7" width="7" height="8" rx="1.5"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
    <line x1="3.5" y1="4.5" x2="3.5" y2="7"/>
    <line x1="6.5" y1="4.5" x2="6.5" y2="7"/>
    <line x1="15.5" y1="15" x2="15.5" y2="17.5"/>
    <line x1="18.5" y1="15" x2="18.5" y2="17.5"/>
  </svg>`,
  // Custom AI — layered hexagon
  `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 2L20 6.9V15.1L11 20L2 15.1V6.9L11 2Z"/>
    <path d="M2 6.9L11 11.8L20 6.9"/>
    <line x1="11" y1="11.8" x2="11" y2="20"/>
  </svg>`,
];

export function ServicesSection() {
  const services = [
    {
      number: '01',
      title: 'AI Automation',
      desc: 'Deploy intelligent agents and AI copilots that handle your most complex business processes — autonomously, accurately, at scale.',
      tags: ['AI Agents', 'ChatGPT Integration', 'Claude Integration', 'Customer Support AI', 'Internal Copilots'],
    },
    {
      number: '02',
      title: 'Workflow Engineering',
      desc: 'Redesign and automate your core business workflows for maximum efficiency. We eliminate bottlenecks and manual handoffs at every stage.',
      tags: ['Process Automation', 'CRM Automation', 'Internal Tools', 'Workflow Optimization'],
    },
    {
      number: '03',
      title: 'API Integration',
      desc: 'Seamlessly connect your entire software ecosystem. We architect robust integration layers that make your tools work as one unified platform.',
      tags: ['System Integrations', 'Payment APIs', 'Data Pipelines', 'Webhooks'],
    },
    {
      number: '04',
      title: 'Custom AI Systems',
      desc: 'Build bespoke AI infrastructure tailored to your domain. From knowledge management to intelligent search — systems that learn your business.',
      tags: ['RAG Systems', 'Knowledge Base AI', 'Internal Copilots', 'Vector Search'],
    },
  ];

  return `
  <section class="section" id="services" aria-labelledby="services-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">What We Build</span>
      <h2 class="section-title reveal reveal-delay-1" id="services-title">
        End-to-end automation<br>
        <span class="gradient-text">for modern enterprises</span>
      </h2>
      <p class="section-subtitle reveal reveal-delay-2">
        Four core service pillars, engineered to transform how your organization operates, scales, and competes.
      </p>

      <div class="services__grid">
        ${services.map((s, i) => `
          <article class="service-card reveal reveal-delay-${(i % 2) + 1}" aria-labelledby="service-${i}-title">
            <div class="service-card__number">${s.number}</div>
            <div class="service-card__icon">${serviceIcons[i]}</div>
            <h3 class="service-card__title" id="service-${i}-title">${s.title}</h3>
            <p class="service-card__desc">${s.desc}</p>
            <div class="service-card__tags" aria-label="Technologies used">
              ${s.tags.map(t => `<span class="service-tag">${t}</span>`).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
