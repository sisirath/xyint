/* ═══════════════════════════════════════════════
   COMPONENT: Footer
   ═══════════════════════════════════════════════ */
export function Footer() {
  const year = new Date().getFullYear();

  return `
  <footer class="footer" id="footer" aria-label="Site footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a href="#" class="navbar__logo" aria-label="XY Intelligence Home" style="margin-bottom:0;text-decoration:none;">
            <div class="navbar__logo-premium">
              <span class="logo-xy">XY</span><span class="logo-dot">.</span>
            </div>
          </a>
          <p class="footer__brand-tagline">
            Designing intelligent automation systems for the organizations shaping tomorrow.
          </p>
        </div>

        <div class="footer__col">
          <div class="footer__col-title">Company</div>
          <a href="#about" class="footer__link">About</a>
          <a href="#team" class="footer__link">Team</a>
          <a href="#process" class="footer__link">Process</a>
          <a href="#testimonials" class="footer__link">Case Studies</a>
          <a href="#contact" class="footer__link">Careers</a>
        </div>

        <div class="footer__col">
          <div class="footer__col-title">Services</div>
          <a href="#services" class="footer__link">AI Automation</a>
          <a href="#services" class="footer__link">Workflow Engineering</a>
          <a href="#services" class="footer__link">API Integration</a>
          <a href="#services" class="footer__link">Custom AI Systems</a>
          <a href="#services" class="footer__link">AI Consulting</a>
        </div>

        <div class="footer__col">
          <div class="footer__col-title">Connect</div>
          <a href="#contact" class="footer__link">hello@xyintelligence.com</a>
          <a href="#contact" class="footer__link">+1 (555) 000-0000</a>
          <a href="#contact" class="footer__link">LinkedIn</a>
          <a href="#contact" class="footer__link">Twitter / X</a>
          <a href="#contact" class="footer__link">Book a Call</a>
        </div>
      </div>

      <div class="divider"></div>

      <div class="footer__bottom">
        <span class="footer__copyright">© ${year} XY Intelligence. All rights reserved.</span>
        <div class="footer__bottom-links">
          <a href="#" class="footer__link" style="margin:0;font-size:0.78rem;">Privacy Policy</a>
          <a href="#" class="footer__link" style="margin:0;font-size:0.78rem;">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
  `;
}
