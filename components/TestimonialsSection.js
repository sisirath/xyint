/* ═══════════════════════════════════════════════
   COMPONENT: TestimonialsSection
   ═══════════════════════════════════════════════ */
export function TestimonialsSection() {
    const testimonials = [
        {
            text: 'XY Intelligence transformed our entire customer support operation. What used to require a team of 12 agents is now handled autonomously by their AI system — with higher satisfaction scores than ever before.',
            name: 'Sarah M.',
            title: 'COO, SaaS Platform',
            initial: 'S',
        },
        {
            text: 'Their automation architecture is unlike anything I\'ve seen from a consulting firm. They didn\'t just automate our workflows — they redesigned them from first principles. The ROI was visible within weeks of deployment.',
            name: 'James K.',
            title: 'Head of Operations, FinTech Scale-up',
            initial: 'J',
        },
        {
            text: 'We evaluated five vendors and XY Intelligence was the only team that truly understood the complexity of our regulatory environment. Their RAG system now processes thousands of compliance documents automatically.',
            name: 'Rachel T.',
            title: 'VP Technology, Enterprise Healthcare',
            initial: 'R',
        },
    ];

    return `
  <section class="section section--alt" id="testimonials" aria-labelledby="testimonials-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">Client Results</span>
      <h2 class="section-title reveal reveal-delay-1" id="testimonials-title">
        Trusted by teams building<br>
        <span class="gradient-text">the future of operations</span>
      </h2>

      <div class="testimonials__grid" role="list" aria-label="Client testimonials">
        ${testimonials.map((t, i) => `
          <article class="testimonial-card reveal reveal-delay-${i + 1}" role="listitem">
            <div class="testimonial-card__stars" aria-label="5 star rating">★★★★★</div>
            <div class="testimonial-card__quote-mark" aria-hidden="true">"</div>
            <p class="testimonial-card__text">${t.text}</p>
            <div class="testimonial-card__author">
              <div class="testimonial-card__avatar" aria-hidden="true">${t.initial}</div>
              <div class="testimonial-card__author-info">
                <div class="testimonial-card__author-name">${t.name}</div>
                <div class="testimonial-card__author-title">${t.title}</div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
