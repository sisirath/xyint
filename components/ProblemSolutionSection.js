/* ═══════════════════════════════════════════════
   COMPONENT: ProblemSolutionSection
   ═══════════════════════════════════════════════ */
export function ProblemSolutionSection() {
  const problems = [
    { title: 'Disconnected Tools', desc: 'Siloed software creates data gaps and slows decision-making across teams.' },
    { title: 'Manual Operations', desc: 'Repetitive human tasks drain resources and introduce costly errors.' },
    { title: 'Inefficient Workflows', desc: 'Broken processes create bottlenecks that limit growth and agility.' },
    { title: 'Fragmented Systems', desc: 'Integration failures result in lost revenue and poor customer experience.' },
  ];

  const solutions = [
    'AI agents that unify and orchestrate your entire tool ecosystem',
    'Automated workflows that replace manual work at every touchpoint',
    'Intelligent data pipelines with real-time visibility and control',
    'Enterprise-grade integration architecture built for scale',
  ];

  const workflowSteps = [
    { label: 'Audit existing systems' },
    { label: 'Map automation opportunities' },
    { label: 'Design AI architecture' },
    { label: 'Deploy & optimize' },
  ];

  return `
  <section class="section problem-solution" id="approach" aria-labelledby="ps-title">
    <div class="container">
      <div class="problem-solution__grid">
        <div class="problem-solution__side">
          <div class="problem-solution__tag problem-solution__tag--problem reveal">
            <div class="problem-solution__tag-bar"></div>
            <span class="problem-solution__tag-label">The Problem</span>
          </div>
          <h2 class="problem-solution__heading reveal reveal-delay-1" id="ps-title">
            Modern businesses drown in operational complexity
          </h2>
          <ul class="problem-solution__list" role="list">
            ${problems.map((p, i) => `
              <li class="problem-solution__item reveal reveal-delay-${i + 1}">
                <span class="problem-solution__item-dash" aria-hidden="true">—</span>
                <span class="problem-solution__item-text"><strong>${p.title}:</strong> ${p.desc}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="problem-solution__side problem-solution__side--right">
          <div class="problem-solution__tag problem-solution__tag--solution reveal">
            <div class="problem-solution__tag-bar"></div>
            <span class="problem-solution__tag-label">Our Solution</span>
          </div>
          <h2 class="problem-solution__heading reveal reveal-delay-1">
            We architect intelligence into every layer of your operations
          </h2>
          <ul class="problem-solution__list" role="list">
            ${solutions.map((s, i) => `
              <li class="problem-solution__item reveal reveal-delay-${i + 1}">
                <span class="problem-solution__item-dash" aria-hidden="true">—</span>
                <span class="problem-solution__item-text">${s}</span>
              </li>
            `).join('')}
          </ul>

          <div class="workflow-diagram reveal reveal-delay-3">
            <div class="workflow-diagram__title">XY Intelligence Process Flow</div>
            <div class="workflow-steps" role="list">
              ${workflowSteps.map((step, i) => `
                <div class="workflow-step" role="listitem">
                  <div class="workflow-step__node" aria-hidden="true">${String(i + 1).padStart(2, '0')}</div>
                  <div class="workflow-step__label">${step.label}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}
