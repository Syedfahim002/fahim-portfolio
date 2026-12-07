let activeFilter = "All";

    // Render Profile Avatar (supports custom photo URL or crisp SIF monogram)
    function renderAvatar() {
      const container = document.getElementById("profile-avatar-container");
      if (PORTFOLIO_CONFIG.avatarUrl) {
        container.innerHTML = `<img src="${PORTFOLIO_CONFIG.avatarUrl}" alt="${PORTFOLIO_CONFIG.name}" class="w-full h-full object-cover" />`;
      } else {
        container.innerHTML = `
          <div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-cyan-950/60 text-white">
            <span class="font-display font-bold text-xl tracking-wider text-cyan-400">SIF</span>
            <span class="font-mono-code text-[9px] text-zinc-500 mt-0.5">YOUR PHOTO</span>
          </div>
        `;
      }
    }

    // Render Tech Stack Marquee (duplicated seamlessly for infinite scroll)
    function renderTechStack() {
      const track = document.getElementById("stack-marquee");
      const items = [...PORTFOLIO_CONFIG.techStack, ...PORTFOLIO_CONFIG.techStack];
      track.innerHTML = items.map(tech => `
        <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/90 border border-white/10 text-xs font-mono-code text-zinc-300 hover:border-cyan-500/60 hover:text-cyan-300 transition shrink-0">
          <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
          ${tech}
        </span>
      `).join("");
    }

    // Render Social Media Card Buttons
    function renderSocials() {
      const list = document.getElementById("social-buttons-list");
      list.innerHTML = PORTFOLIO_CONFIG.socials.map(s => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer"
           class="social-btn flex items-center justify-between px-4 py-3 rounded-2xl bg-zinc-900/80 border border-white/10 group">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-cyan-600/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition">
              <i data-lucide="${s.icon}" class="w-4 h-4"></i>
            </div>
            <div>
              <div class="text-sm font-medium text-white">${s.label}</div>
              <div class="text-[11px] text-zinc-500">${s.subtext}</div>
            </div>
          </div>
          <i data-lucide="arrow-up-right" class="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition"></i>
        </a>
      `).join("");
    }

    // Render Project Cards (Screenshot + 2 Buttons: GitHub & Live Preview)
    function renderProjects() {
      const grid = document.getElementById("projects-grid");
      const filtered = activeFilter === "All"
        ? PORTFOLIO_CONFIG.projects
        : PORTFOLIO_CONFIG.projects.filter(p => p.category === activeFilter);

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-zinc-500 text-sm">No projects in this category yet.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(proj => `
        <article class="project-card glass-card rounded-2xl overflow-hidden flex flex-col justify-between group" data-tilt>
          <div>
            <!-- Project Screenshot -->
            <div class="relative aspect-video overflow-hidden bg-zinc-900 border-b border-white/10">
            <img src="${proj.screenshot}" alt="${proj.title} screenshot" loading="lazy" decoding="async" class="thumb-img w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono-code uppercase tracking-wider bg-black/70 border border-cyan-500/40 text-cyan-300 backdrop-blur-md">
                ${proj.category}
              </span>
            </div>

            <!-- Project Info -->
            <div class="p-5">
              <h3 class="text-lg font-bold text-white group-hover:text-cyan-400 transition">${proj.title}</h3>
              <p class="text-xs text-zinc-400 leading-relaxed mt-2 line-clamp-3">${proj.description}</p>
              <div class="flex flex-wrap gap-1.5 mt-4">
                ${proj.tags.map(t => `<span class="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono-code text-zinc-300">${t}</span>`).join("")}
              </div>
            </div>
          </div>

          <!-- 2 Action Buttons: GitHub Link + Live Preview -->
          <div class="px-5 pb-5 pt-2 grid grid-cols-2 gap-3">
            <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs font-medium text-zinc-200 hover:border-cyan-500/50 hover:text-white transition">
              <i data-lucide="github" class="w-3.5 h-3.5"></i>
              GitHub
            </a>
            ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer"
   class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-700 text-xs font-medium text-white shadow-md shadow-cyan-600/25 hover:shadow-cyan-600/45 transition">
  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
  Live Preview
</a>` : ""}
          </div>
        </article>
      `).join("");

      if (window.lucide) lucide.createIcons();
      attachCardTilt();
    }

    // 3D Tilt on Project Cards
    function attachCardTilt() {
      document.querySelectorAll("[data-tilt]").forEach(card => {
        card.addEventListener("mousemove", e => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        });
      });
    }

    // Toast Helper
    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById("toast");
      document.getElementById("toast-msg").textContent = msg;
      toast.classList.remove("translate-y-20", "opacity-0");
      toast.classList.add("translate-y-0", "opacity-100");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add("translate-y-20", "opacity-0");
        toast.classList.remove("translate-y-0", "opacity-100");
      }, 3200);
    }

    // Typing Animation in Hero Terminal
    function startTerminalTyping() {
      const lines = [
        '{ "role": "Python/Django & Flutter Developer"}',
        '{ "stack": ["Python", "Django", "Dart", "Flutter"] }',
        '{ "status": "Learning & building every day" }',
        '{ "tools": ["Git", "GitHub", "VS Code", "Tailwind CSS"] }'
      ];
      const el = document.getElementById("typing-terminal");
      let lineIdx = 0;
      let charIdx = 0;
      let deleting = false;

      function tick() {
        const current = lines[lineIdx];
        if (!deleting) {
          el.textContent = current.slice(0, charIdx + 1) + "_";
          charIdx++;
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tick, 1800);
            return;
          }
          setTimeout(tick, 38);
        } else {
          el.textContent = current.slice(0, charIdx) + "_";
          charIdx--;
          if (charIdx < 0) {
            deleting = false;
            charIdx = 0;
            lineIdx = (lineIdx + 1) % lines.length;
            setTimeout(tick, 350);
            return;
          }
          setTimeout(tick, 20);
        }
      }
      tick();
    }

    // Initialize Everything
    document.addEventListener("DOMContentLoaded", () => {
      document.getElementById("year").textContent = new Date().getFullYear();
      document.getElementById("email-display").textContent = PORTFOLIO_CONFIG.email;

      renderAvatar();
      renderTechStack();
      renderSocials();
      renderProjects();
      startTerminalTyping();
      if (window.lucide) lucide.createIcons();

      // Cursor Spotlight & 3D Orb Parallax
    if (window.matchMedia("(hover: hover)").matches) {
     const orb = document.getElementById("crimson-orb");
    let mouseRaf = null;
    window.addEventListener("mousemove", e => {
    if (mouseRaf) return;
    mouseRaf = requestAnimationFrame(() => {
    document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
    document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    if (orb) {
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -18;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * 18;
      orb.style.transform = `perspective(900px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    }
    mouseRaf = null;
  });
}, { passive: true });
    }

      // Scroll Progress Bar
      window.addEventListener("scroll", () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        document.getElementById("scroll-progress").style.width = `${pct}%`;
      });

      // Scroll Reveal Observer
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".scroll-reveal").forEach(el => observer.observe(el));

      // Mobile Menu Toggle
      const menuBtn = document.getElementById("mobile-menu-btn");
      const mobileMenu = document.getElementById("mobile-menu");
      menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
      document.querySelectorAll(".mobile-nav-link").forEach(link => {
        link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
      });

      // Project Filter Tabs
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          activeFilter = btn.dataset.filter;
          document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("bg-cyan-600", "text-white");
            b.classList.add("text-zinc-400");
          });
          btn.classList.add("bg-cyan-600", "text-white");
          btn.classList.remove("text-zinc-400");
          renderProjects();
        });
      });

      // Copy Email with Fallback
      document.getElementById("copy-email-btn").addEventListener("click", () => {
        const email = PORTFOLIO_CONFIG.email;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => showToast("Email copied to clipboard!")).catch(() => fallbackCopy(email));
        } else {
          fallbackCopy(email);
        }
      });

      function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast("Email copied to clipboard!");
      }

     // Contact Form Submit (Web3Forms)
document.getElementById("contact-form").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const sender = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  const btn = form.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = "Sending...";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: "be4c9d7b-1782-41f1-8a50-ee7b3d2bd8ec",
        name: sender,
        email: email,
        message: message
      })
    });
    const data = await res.json();
    if (data.success) {
      form.reset();
      showToast(`Thanks ${sender}! Your message has been sent.`);
    } else {
      showToast("Failed to send. Please try emailing directly.");
    }
  } catch {
    showToast("Network error. Please try again.");
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Send Message';
    if (window.lucide) lucide.createIcons();
  }
  });
    });

 