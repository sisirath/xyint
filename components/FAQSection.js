/* ═══════════════════════════════════════════════
   COMPONENT: FAQSection
   ═══════════════════════════════════════════════ */
export function FAQSection() {
    const faqs = [
        {
            id: 'faq-1',
            question: 'What types of companies do you work with?',
            answer: 'We work with organizations of all sizes — from growth-stage startups to global enterprises across SaaS, finance, healthcare, e-commerce, logistics, and more. Our systems are designed to scale regardless of your current operational size.',
        },
        {
            id: 'faq-2',
            question: 'How long does a typical automation project take?',
            answer: 'Project timelines depend on scope and complexity. Discovery and architecture phases typically take 1–2 weeks. MVP automation systems can be deployed within 4–8 weeks. Enterprise-scale implementations generally run 2–4 months from kickoff to production launch.',
        },
        {
            id: 'faq-3',
            question: 'Can we choose which AI models power our system?',
            answer: 'Absolutely. Our architecture is fully model-agnostic. We work with OpenAI, Anthropic Claude, Google Gemini, and open-source models. We help you select the right model stack based on your performance requirements, data privacy obligations, and budget constraints.',
        },
        {
            id: 'faq-4',
            question: 'Do you work with international clients?',
            answer: 'Yes. XY Intelligence operates globally. We have clients across North America, Europe, the Middle East, and Asia Pacific. Our team is structured for remote-first collaboration and can adapt to any timezone or compliance environment.',
        },
        {
            id: 'faq-5',
            question: 'What happens after the system is deployed?',
            answer: 'We provide comprehensive post-deployment support including monitoring, performance analytics, and iterative optimization. Most clients engage us on ongoing retainer arrangements to continuously improve and expand their automation capabilities as their business evolves.',
        },
        {
            id: 'faq-6',
            question: 'How do you ensure data security and compliance?',
            answer: 'Security is fundamental to every system we build. We design with enterprise security standards from day one — including data encryption, access controls, audit logging, and compliance frameworks (SOC 2, GDPR, HIPAA as applicable). We can also support fully on-premise deployments for strict data sovereignty requirements.',
        },
    ];

    return `
  <section class="section" id="faq" aria-labelledby="faq-title">
    <div class="container">
      <div style="text-align:center;">
        <span class="section-label reveal" aria-hidden="true">FAQ</span>
        <h2 class="section-title reveal reveal-delay-1" id="faq-title">
          Frequently asked<br>
          <span class="gradient-text">questions</span>
        </h2>
      </div>

      <div class="faq__list" role="list" aria-label="Frequently asked questions">
        ${faqs.map((f, i) => `
          <div class="faq-item reveal reveal-delay-${(i % 3) + 1}" id="${f.id}-item" role="listitem">
            <button
              class="faq-item__trigger"
              aria-expanded="false"
              aria-controls="${f.id}-body"
              id="${f.id}-trigger"
            >
              <span class="faq-item__question">${f.question}</span>
              <span class="faq-item__icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-item__body" id="${f.id}-body" role="region" aria-labelledby="${f.id}-trigger">
              <p class="faq-item__answer">${f.answer}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}

export function initFAQ() {
    document.querySelectorAll('.faq-item__trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            const isOpen = item.classList.toggle('open');
            trigger.setAttribute('aria-expanded', isOpen);
        });
    });
}
