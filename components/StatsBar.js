/* ═══════════════════════════════════════════════
   COMPONENT: StatsBar
   ═══════════════════════════════════════════════ */
export function StatsBar() {
    const stats = [
        { value: '150+', label: 'Automation Systems Deployed' },
        { value: '60%', label: 'Average Ops Cost Reduction' },
        { value: '40+', label: 'Enterprise Clients' },
        { value: '24h', label: 'Avg. Discovery Response' },
    ];

    return `
  <div class="stats-bar" role="region" aria-label="Key statistics">
    <div class="container">
      <div class="stats-bar__grid">
        ${stats.map((s, i) => `
          <div class="stats-bar__item reveal reveal-delay-${i + 1}">
            <div class="stats-bar__value" aria-label="${s.value}">${s.value}</div>
            <div class="stats-bar__label">${s.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>
  `;
}
