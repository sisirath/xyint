/* ═══════════════════════════════════════════════
   COMPONENT: AIModelSelectionSection
   ═══════════════════════════════════════════════ */
export function AIModelSelectionSection() {
  const models = [
    {
      id: 'openai',
      mark: 'GPT',
      name: 'OpenAI GPT-4',
      desc: 'Industry-leading reasoning, coding, and instruction following. Optimal for complex enterprise workflows.',
    },
    {
      id: 'claude',
      mark: 'CLD',
      name: 'Claude',
      desc: 'Exceptional for nuanced analysis, long-context tasks, and document processing at enterprise scale.',
    },
    {
      id: 'gemini',
      mark: 'GEM',
      name: 'Gemini',
      desc: 'Google\'s multimodal powerhouse. Ideal for vision, structured data, and deep Google ecosystem integration.',
    },
    {
      id: 'opensource',
      mark: 'OSS',
      name: 'Open Source',
      desc: 'Llama, Mistral, and custom fine-tuned models. Full data sovereignty with on-premise deployment options.',
    },
  ];

  return `
  <section class="section section--alt" id="ai-models" aria-labelledby="ai-models-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">AI Flexibility</span>
      <div class="ai-selection__intro">
        <h2 class="section-title reveal reveal-delay-1" id="ai-models-title">
          Choose your AI.<br>
          <span class="gradient-text">We handle the rest.</span>
        </h2>
        <p class="section-subtitle reveal reveal-delay-2" style="max-width:100%;">
          Our systems are model-agnostic. Deploy with the AI that fits your compliance, cost, and capability requirements — or mix and match across use cases.
        </p>
      </div>

      <div class="ai-models__grid">
        ${models.map((m, i) => `
          <div class="ai-model-card reveal reveal-delay-${i + 1}" data-model="${m.id}" tabindex="0" role="button" aria-pressed="false">
            <div class="ai-model-card__check" aria-hidden="true">
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="1,4 3.5,6.5 9,1"/></svg>
            </div>
            <div class="ai-model-card__mark">${m.mark}</div>
            <div class="ai-model-card__name">${m.name}</div>
            <p class="ai-model-card__desc">${m.desc}</p>
          </div>
        `).join('')}
      </div>

      <div class="ai-selection__note reveal">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="8"/><line x1="9" y1="5.5" x2="9" y2="9.5"/><circle cx="9" cy="12" r="0.9" fill="currentColor" stroke="none"/></svg>
        <p class="ai-selection__note-text">
          <strong>Vendor-agnostic by design.</strong> XY Intelligence builds your automation infrastructure to be modular and swappable — so when AI capabilities evolve, your system evolves with them. No lock-in. No migration nightmares.
        </p>
      </div>
    </div>
  </section>
  `;
}

export function initAIModelSelection() {
  document.querySelectorAll('.ai-model-card').forEach(card => {
    const toggle = () => {
      const isActive = card.classList.toggle('active');
      card.setAttribute('aria-pressed', isActive);
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}
