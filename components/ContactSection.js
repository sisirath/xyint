/* ═══════════════════════════════════════════════
   COMPONENT: ContactSection
   ═══════════════════════════════════════════════ */
export function ContactSection() {
  return `
  <section class="section section--alt" id="contact" aria-labelledby="contact-title">
    <div class="container">
      <span class="section-label reveal" aria-hidden="true">Get in Touch</span>
      <h2 class="section-title reveal reveal-delay-1" id="contact-title">
        Let's build something<br>
        <span class="gradient-text">intelligent together</span>
      </h2>

      <div class="contact__grid">
        <div class="contact__info">
          <div class="contact__info-item reveal">
            <div class="contact__info-label">Email</div>
            <div class="contact__info-text">hello@xyintelligence.com</div>
          </div>
          <div class="contact__info-item reveal reveal-delay-1">
            <div class="contact__info-label">Phone</div>
            <div class="contact__info-text">+1 (555) 000-0000</div>
          </div>
          <div class="contact__info-item reveal reveal-delay-2">
            <div class="contact__info-label">Location</div>
            <div class="contact__info-text">Global — Remote-first operations</div>
          </div>
          <div class="contact__info-item reveal reveal-delay-3">
            <div class="contact__info-label">Response Time</div>
            <div class="contact__info-text">Within 24 business hours</div>
          </div>
        </div>

        <div class="contact__form reveal reveal-delay-1">
          <h3 class="contact__form-title">Book a Discovery Call</h3>
          <p class="contact__form-sub">Tell us about your project and we'll get back to you within 24 hours.</p>

          <form id="contactForm" aria-label="Contact form" novalidate>
            <div class="form__row">
              <div class="form__group">
                <label class="form__label" for="form-name">Your Name</label>
                <input class="form__input" type="text" id="form-name" name="name" placeholder="Jane Smith" required autocomplete="name"/>
              </div>
              <div class="form__group">
                <label class="form__label" for="form-email">Email Address</label>
                <input class="form__input" type="email" id="form-email" name="email" placeholder="jane@company.com" required autocomplete="email"/>
              </div>
            </div>
            <div class="form__group">
              <label class="form__label" for="form-company">Company</label>
              <input class="form__input" type="text" id="form-company" name="company" placeholder="Acme Corp" autocomplete="organization"/>
            </div>
            <div class="form__group">
              <label class="form__label" for="form-message">Message</label>
              <textarea class="form__textarea" id="form-message" name="message" placeholder="Tell us about your automation goals and current challenges..." required rows="5"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">
              Send Message
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.innerHTML = 'Message Sent';
    btn.disabled = true;
    btn.style.opacity = '0.6';
    setTimeout(() => {
      btn.innerHTML = `Send Message <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      btn.disabled = false;
      btn.style.opacity = '1';
      form.reset();
    }, 3000);
  });
}
