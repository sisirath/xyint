/* ═══════════════════════════════════════════════
   COMPONENT: Navbar
   ═══════════════════════════════════════════════ */
export function Navbar() {
  return `
  <nav class="navbar" id="navbar" aria-label="Main navigation">
    <div class="navbar__inner">
      <a href="#" class="navbar__logo" aria-label="XY Intelligence Home">
        <div class="navbar__logo-premium">
          <span class="logo-xy">XY</span><span class="logo-dot">.</span>
        </div>
      </a>

      <nav class="navbar__nav" aria-label="Primary links">
        <a href="#services" class="navbar__link">Services</a>
        <a href="#industries" class="navbar__link">Industries</a>
        <a href="#process" class="navbar__link">Process</a>
        <a href="#technology" class="navbar__link">Technology</a>
        <a href="#about" class="navbar__link">About</a>
        <a href="#contact" class="navbar__link">Contact</a>
      </nav>

      <div class="navbar__cta-area">
        <a href="#contact" class="btn btn-outline btn-sm">Book a Discovery Call</a>
      </div>

      <button class="navbar__hamburger" id="hamburgerBtn" aria-label="Toggle menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>

  <div class="navbar__mobile-menu" id="mobileMenu" role="dialog" aria-label="Mobile navigation">
    <a href="#services" class="navbar__mobile-link">Services</a>
    <a href="#industries" class="navbar__mobile-link">Industries</a>
    <a href="#process" class="navbar__mobile-link">Process</a>
    <a href="#technology" class="navbar__mobile-link">Technology</a>
    <a href="#about" class="navbar__mobile-link">About</a>
    <a href="#contact" class="navbar__mobile-link">Contact</a>
    <div class="navbar__mobile-cta">
      <a href="#contact" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px;">Book a Discovery Call</a>
    </div>
  </div>
  `;
}

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = hamburgerBtn.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('.navbar__mobile-link, .btn').forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}
