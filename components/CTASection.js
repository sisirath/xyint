/* ═══════════════════════════════════════════════
   COMPONENT: CTASection
   ═══════════════════════════════════════════════ */
export function CTASection() {
  return `
  <section class="section cta-section" id="cta" aria-labelledby="cta-title">
    <div class="cta-section__bg" aria-hidden="true"></div>
    <div class="cta-section__grid-overlay" aria-hidden="true"></div>
    <div class="container cta-section__content">
      <span class="cta-section__badge reveal">Start Your Transformation</span>
      <h2 class="cta-section__title reveal reveal-delay-1" id="cta-title">
        Ready to Simplify<br>
        <span class="gradient-text">Your Operations?</span>
      </h2>
      <p class="cta-section__subtitle reveal reveal-delay-2">
        Join the organizations that have eliminated operational complexity and unlocked new levels of efficiency with XY Intelligence.
      </p>
      <div class="cta-section__actions reveal reveal-delay-3">
        <a href="#contact" class="btn btn-primary btn-lg">
          Book a Discovery Call
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a href="#contact" class="btn btn-outline btn-lg">Contact Us</a>
      </div>
    </div>
  </section>
  `;
}
