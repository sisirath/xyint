/* ═══════════════════════════════════════════════
   COMPONENT: HeroSection
   ═══════════════════════════════════════════════ */
export function HeroSection() {
    return `
  <section class="hero" id="home" aria-labelledby="hero-title">
    <canvas class="hero__canvas" id="heroCanvas" aria-hidden="true"></canvas>
    <div class="hero__gradient-overlay" aria-hidden="true"></div>

    <div class="hero__content">
      <div class="hero__eyebrow reveal">
        <span class="hero__eyebrow-dot" aria-hidden="true"></span>
        AI Automation Consultancy
      </div>

      <h1 class="hero__title reveal reveal-delay-1" id="hero-title">
        Intelligent Systems.<br>
        <span class="hero__title-accent">Simplified Operations.</span>
      </h1>

      <p class="hero__subtitle reveal reveal-delay-2">
        XY Intelligence helps organizations eliminate complexity by designing intelligent automation systems, advanced workflows, and AI-powered infrastructures.
      </p>

      <div class="hero__actions reveal reveal-delay-3">
        <a href="#contact" class="btn btn-primary btn-lg">
          Book a Discovery Call
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a href="#process" class="btn btn-outline btn-lg">Explore Our Approach</a>
      </div>
    </div>
  </section>
  `;
}

export function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w, h, nodes, animFrame;
    const NODE_COUNT = 65;
    const MAX_DIST = 160;
    const MOUSE = { x: -9999, y: -9999 };

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    function createNodes() {
        nodes = Array.from({ length: NODE_COUNT }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 1.5 + 0.5,
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);

        // Update & draw nodes
        nodes.forEach(n => {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;

            // Mouse repulsion
            const dx = n.x - MOUSE.x;
            const dy = n.y - MOUSE.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                n.x += dx / dist * 0.8;
                n.y += dy / dist * 0.8;
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(192,192,192,0.4)';
            ctx.fill();
        });

        // Draw edges
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    const alpha = (1 - dist / MAX_DIST) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = `rgba(192,192,192,${alpha})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }

        animFrame = requestAnimationFrame(draw);
    }

    window.addEventListener('mousemove', e => {
        MOUSE.x = e.clientX;
        MOUSE.y = e.clientY;
    }, { passive: true });

    window.addEventListener('resize', () => {
        resize();
        createNodes();
    }, { passive: true });

    resize();
    createNodes();
    draw();
}
