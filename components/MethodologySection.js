/* ═══════════════════════════════════════════════
   COMPONENT: MethodologySection
   ═══════════════════════════════════════════════ */
export function MethodologySection() {
  const steps = [
    {
      title: 'Discovery',
      desc: 'Deep-dive workshops to understand your goals, pain points, and operational landscape.',
    },
    {
      title: 'System Analysis',
      desc: 'Audit your tech stack, identify automation opportunities, and map dependencies.',
    },
    {
      title: 'Architecture Design',
      desc: 'Design a scalable AI architecture tailored to your requirements and infrastructure.',
    },
    {
      title: 'Development',
      desc: 'Build, test, and iterate on your automation systems using agile sprints.',
    },
    {
      title: 'Deployment',
      desc: 'Production launch with comprehensive testing, monitoring, and documentation.',
    },
    {
      title: 'Optimization',
      desc: 'Continuous improvement through performance monitoring, analytics, and iteration.',
    },
  ];

  return `
  <section class="section" id="process" aria-labelledby="methodology-title">
    <div class="container">
      <div style="text-align:center;">
        <span class="section-label reveal" aria-hidden="true">How We Work</span>
        <h2 class="section-title reveal reveal-delay-1" id="methodology-title">
          A proven methodology for<br>
          <span class="gradient-text">intelligent transformation</span>
        </h2>
        <p class="section-subtitle reveal reveal-delay-2" style="margin:0 auto;">
          Six precision-executed phases that take your organization from complexity to clarity.
        </p>
      </div>

      <div class="methodology__timeline" role="list" aria-label="Methodology steps">
        ${steps.map((s, i) => `
          <div class="methodology-step reveal reveal-delay-${(i % 3) + 1}" role="listitem">
            <div class="methodology-step__number" aria-label="Step ${i + 1}">
              <span class="methodology-step__num-text">0${i + 1}</span>
            </div>
            <h3 class="methodology-step__title">${s.title}</h3>
            <p class="methodology-step__desc">${s.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
