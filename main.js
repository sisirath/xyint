/* ═══════════════════════════════════════════════
   XY INTELLIGENCE — MAIN APPLICATION ORCHESTRATOR
   ═══════════════════════════════════════════════ */

import { Navbar, initNavbar } from './components/Navbar.js';
import { HeroSection, initHeroCanvas } from './components/HeroSection.js';
import { ProblemSolutionSection } from './components/ProblemSolutionSection.js';
import { StatsBar } from './components/StatsBar.js';
import { ServicesSection } from './components/ServicesSection.js';
import { IndustriesSection } from './components/IndustriesSection.js';
import { TechnologyStackSection } from './components/TechnologyStackSection.js';
import { AIModelSelectionSection, initAIModelSelection } from './components/AIModelSelectionSection.js';
import { MethodologySection } from './components/MethodologySection.js';
import { WhyChooseUsSection } from './components/WhyChooseUsSection.js';
import { FounderSection } from './components/FounderSection.js';
import { TestimonialsSection } from './components/TestimonialsSection.js';
import { FAQSection, initFAQ } from './components/FAQSection.js';
import { CTASection } from './components/CTASection.js';
import { ContactSection, initContactForm } from './components/ContactSection.js';
import { Footer } from './components/Footer.js';

/* ─── Page Component Registry ─── */
/* To reorder, add, or remove sections, simply edit this array */
const PAGE_SECTIONS = [
    { id: 'section-hero', render: HeroSection, enabled: true },
    { id: 'section-stats', render: StatsBar, enabled: true },
    { id: 'section-problem', render: ProblemSolutionSection, enabled: true },
    { id: 'section-services', render: ServicesSection, enabled: true },
    { id: 'section-industries', render: IndustriesSection, enabled: true },
    { id: 'section-tech', render: TechnologyStackSection, enabled: true },
    { id: 'section-ai-models', render: AIModelSelectionSection, enabled: true },
    { id: 'section-methodology', render: MethodologySection, enabled: true },
    { id: 'section-why', render: WhyChooseUsSection, enabled: true },
    { id: 'section-founders', render: FounderSection, enabled: true },
    { id: 'section-testimonials', render: TestimonialsSection, enabled: true },
    { id: 'section-faq', render: FAQSection, enabled: true },
    { id: 'section-cta', render: CTASection, enabled: true },
    { id: 'section-contact', render: ContactSection, enabled: true },
];

/* ─── Render Engine ─── */
function renderPage() {
    const app = document.getElementById('app');
    if (!app) return;

    // Render navbar
    app.innerHTML = Navbar();

    // Render all enabled sections
    const main = document.createElement('main');
    main.setAttribute('id', 'main-content');

    PAGE_SECTIONS
        .filter(s => s.enabled)
        .forEach(section => {
            const wrapper = document.createElement('div');
            wrapper.id = section.id;
            wrapper.innerHTML = section.render();
            main.appendChild(wrapper);
        });

    app.appendChild(main);

    // Render footer
    const footerEl = document.createElement('div');
    footerEl.innerHTML = Footer();
    app.appendChild(footerEl);
}

/* ─── Scroll Reveal ─── */
function initScrollReveal() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ─── Smooth Scroll for Anchor Links ─── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
            const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

/* ─── Active Nav Link Highlighting ─── */
function initActiveLinks() {
    const sections = document.querySelectorAll('section[id], div[id^="section-"]');
    const navLinks = document.querySelectorAll('.navbar__link');

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        const href = link.getAttribute('href').slice(1);
                        link.classList.toggle('active', entry.target.id === href || entry.target.querySelector(`#${href}`) !== null);
                    });
                }
            });
        },
        { threshold: 0.3 }
    );

    sections.forEach(s => observer.observe(s));
}

/* ─── Bootstrap ─── */
function init() {
    renderPage();
    initNavbar();
    initHeroCanvas();
    initScrollReveal();
    initSmoothScroll();
    initAIModelSelection();
    initFAQ();
    initContactForm();

    // Re-observe reveals after render (in case DOM wasn't ready)
    requestAnimationFrame(() => {
        document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92) {
                el.classList.add('visible');
            }
        });
        initActiveLinks();
    });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
