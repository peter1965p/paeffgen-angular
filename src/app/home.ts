import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { LangService } from './lang.service';
import { ParticleCanvasComponent } from './particle-canvas';
import { TerminalComponent, TerminalLine } from './terminal';

const I18N = {
  de: {
    available: 'Verfügbar für Projekte // Remote aus der Vulkaneifel',
    h1sub:     'Fullstack Engineer · TypeScript · Vue · AWS · C# .NET',
    tagline:   'Ich baue Produkte. Nicht Prototypen.',
    taglineSub:'FULLSTACK // AI_ASSISTED // REMOTE_READY',
    intro:     'Von der Datenbankarchitektur bis zum fertigen UI — ich entwickle komplette Systeme. Mein aktuelles Projekt Plexora ist eine modulare Business-Plattform mit Vue 3, Nuxt 4 und AWS DynamoDB. Daneben C#/.NET, Linux-Tooling und KI als Präzisionswerkzeug.',
    metrics: [
      { val: '3',    unit: '+ Projekte', label: 'PRODUKTIONSREIF' },
      { val: '',     unit: '%',          label: 'UPTIME_INDEX' },
      { val: 'AI',   unit: '_FIRST',     label: 'DEV_APPROACH' },
      { val: '100%', unit: '',           label: 'REMOTE_READY' },
    ],
    ctaContact: 'Projekt anfragen →',
    ctaGithub:  'GitHub_Access',
    terminal: [
      { prefix: '> ', text: 'Initialisiere System...',                          color: 'text-slate-500' },
      { prefix: '> ', text: 'Stack: Vue 3 · Nuxt 4 · TypeScript · AWS · C# .NET', color: 'text-blue-400' },
      { prefix: '> ', text: 'AI_Engine: ONLINE  //  Claude · GPT · Gemini',     color: 'text-blue-400' },
      { prefix: '> ', text: 'Plexora: DEPLOYED  //  CRM · Finance · HR · Support', color: 'text-slate-300' },
      { prefix: '> ', text: 'Peter Päffgen: VERFÜGBAR FÜR PROJEKTE',             color: 'text-blue-300' },
    ] as TerminalLine[],
    aboutLabel: 'Über mich',
    aboutH2:    ['Systeme', 'denken.', 'Produkte bauen.'],
    aboutText:  'Ich baue vollständige Systeme — von der Datenbankarchitektur über REST-APIs bis zum fertigen UI. Mein Fokus liegt auf sauberem, modularem Code und Cloud-nativen Architekturen. 40+ Jahre Enterprise-IT geben mir einen Blick auf Systeme den kein Bootcamp lehrt.',
    aboutCards: [
      { title: 'Produkt-Denken',     desc: 'Ich denke in Produkten, nicht in Tickets. Plexora, BlutzuckerApp, sysRunner — alles selbst konzipiert, architekturiert und deployed.' },
      { title: 'AI als Werkzeug',    desc: 'KI nicht als Hype, sondern als Präzisionswerkzeug — um komplexe Systeme zu bauen, schneller zu iterieren und saubere Architekturen zu strukturieren.' },
      { title: 'Full-Stack-Tiefe',   desc: 'Vue/Nuxt, TypeScript, AWS DynamoDB, C#/.NET, Supabase, Linux-Tooling — ich kenne den ganzen Stack, nicht nur eine Schicht.' },
      { title: 'Enterprise-Kontext', desc: '4 Jahre SLA-getriebener Enterprise-Support bei DAX-Konzernen (E.ON, RWE). Arbeitszeugnis: "Hervorragende Leistungen" — Projektende, kein eigenes Verschulden.' },
    ],
    portfolioLabel: 'Portfolio',
    portfolioH2: ['Echte Projekte.', 'Echter Code.'],
    projects: [
      { title: 'Plexora', subtitle: 'Modulare Business-Plattform', desc: 'Vollständige SaaS-Plattform mit CRM, Finance, HR, Support und Analytics — selbst entwickelt, produktionsreif deployed. Multi-Modul-Architektur mit Realtime-Daten und Role-based Access Control.', link: 'https://github.com/peter1965p/plexora', accent: 'blue', tags: ['Vue 3','Nuxt 4','TypeScript','AWS DynamoDB','Supabase','CI/CD'] },
      { title: 'BlutzuckerApp', subtitle: 'Cross-Platform Diabetes Tracker', desc: 'Offline-fähige Desktop-App (Windows, Linux, macOS) mit Cloud-Sync. Datenvisualisierung, PDF-Export, modulare Architektur — echter Nutzen, kein Demo-Projekt.', link: 'https://github.com/peter1965p/BlutzuckerApp', accent: 'violet', tags: ['C#','.NET 9','Avalonia UI','Supabase','OxyPlot','QuestPDF'] },
      { title: 'sysRunner', subtitle: 'Norton-Commander-Style Automation & Linux-Tooling', desc: 'sysRunner — ein moderner Dateimanager im Norton-Commander-Stil für die Kommandozeile. Dazu cachyos-dashboard-qt: Linux System Overview mit Monitoring und Logging.', link: 'https://github.com/peter1965p/sysRunner', accent: 'blue', tags: ['Python','Rust','Qt','Linux','Automation'] },
    ],
    githubBtn: 'GitHub ansehen', requestBtn: 'Anfragen →',
    servicesLabel: 'Services', servicesH2: 'Was ich anbiete',
    services: [
      { title: 'Fullstack-Entwicklung', desc: 'Komplette Webanwendungen von der Datenbankarchitektur bis zum fertigen UI. Vue/Nuxt, Next.js, TypeScript, Tailwind — aus einer Hand, produktionsreif.', tags: ['Vue 3','Nuxt 4','Next.js','TypeScript','Tailwind'], accent: 'blue' },
      { title: 'AI-Integration',        desc: 'KI sinnvoll in Anwendungen einbauen — als Automatisierung, als Assistent, als intelligente Schnittstelle. Kein Hype, nur echter Mehrwert.', tags: ['Claude API','OpenAI','LLM-Orchestrierung','Automation'], accent: 'violet' },
      { title: 'System-Architektur',    desc: 'Datenbank-Design, API-Struktur, Cloud-Setup. Ich denke das System als Ganzes — nicht nur die Oberfläche. Skalierbar, wartbar, durchdacht.', tags: ['AWS','Supabase','PostgreSQL','Node.js','REST-APIs'], accent: 'blue' },
    ],
    stackLabel: 'Tech Stack',
    contactLabel: 'Erreichbarkeit', contactH2: 'Remote First.',
    contactText: 'Ich arbeite vollständig remote — vollständig ausgestattet, selbstständig und lieferstark. Vor-Ort in der DACH-Region auf Anfrage möglich.',
    contactStatus: 'Status // Open',
    contactH3: ['Lass uns', 'reden.'],
    contactDesc: 'Du hast ein Projekt das einen Entwickler braucht der wirklich liefert? Fullstack, Cloud, AI-Integration — schreib mir.',
    contactEmailBtn: 'E-Mail schreiben', contactGithubBtn: 'GitHub ansehen',
    contactAvail: 'Bevorzugt Remote — Vor-Ort auf Anfrage',
    availableLabel: 'Verfügbar', footerStatus: 'System Online // paeffgen-it.de',
  },
  en: {
    available: 'Available for Projects // Remote from the Vulkaneifel',
    h1sub:     'Fullstack Engineer · TypeScript · Vue · AWS · C# .NET',
    tagline:   'I build products. Not prototypes.',
    taglineSub:'FULLSTACK // AI_ASSISTED // REMOTE_READY',
    intro:     'From database architecture to finished UI — I develop complete systems. My current project Plexora is a modular business platform built with Vue 3, Nuxt 4 and AWS DynamoDB. Additionally C#/.NET, Linux tooling and AI as a precision instrument.',
    metrics: [
      { val: '3',    unit: '+ Projects', label: 'PRODUCTION_READY' },
      { val: '',     unit: '%',          label: 'UPTIME_INDEX' },
      { val: 'AI',   unit: '_FIRST',     label: 'DEV_APPROACH' },
      { val: '100%', unit: '',           label: 'REMOTE_READY' },
    ],
    ctaContact: 'Request project →', ctaGithub: 'GitHub_Access',
    terminal: [
      { prefix: '> ', text: 'Initializing system...',                           color: 'text-slate-500' },
      { prefix: '> ', text: 'Stack: Vue 3 · Nuxt 4 · TypeScript · AWS · C# .NET', color: 'text-blue-400' },
      { prefix: '> ', text: 'AI_Engine: ONLINE  //  Claude · GPT · Gemini',     color: 'text-blue-400' },
      { prefix: '> ', text: 'Plexora: DEPLOYED  //  CRM · Finance · HR · Support', color: 'text-slate-300' },
      { prefix: '> ', text: 'Peter Päffgen: AVAILABLE FOR PROJECTS',             color: 'text-blue-300' },
    ] as TerminalLine[],
    aboutLabel: 'About me',
    aboutH2: ['Think in', 'systems.', 'Build products.'],
    aboutText: 'I build complete systems — from database architecture through REST APIs to finished UI. My focus is on clean, modular code and cloud-native architectures. 40+ years of enterprise IT give me a perspective on systems that no bootcamp teaches.',
    aboutCards: [
      { title: 'Product Thinking',   desc: 'I think in products, not tickets. Plexora, BlutzuckerApp, sysRunner — all conceived, architected and deployed by me.' },
      { title: 'AI as a Tool',       desc: 'Not as hype, but as a precision instrument — to build complex systems, iterate faster and structure clean architectures.' },
      { title: 'Full-Stack Depth',   desc: 'Vue/Nuxt, TypeScript, AWS DynamoDB, C#/.NET, Supabase, Linux tooling — I know the full stack, not just one layer.' },
      { title: 'Enterprise Context', desc: '4 years SLA-driven enterprise support at DAX corporations (E.ON, RWE). Reference: "Outstanding performance" — project end, no fault of my own.' },
    ],
    portfolioLabel: 'Portfolio', portfolioH2: ['Real Projects.', 'Real Code.'],
    projects: [
      { title: 'Plexora', subtitle: 'Modular Business Platform', desc: 'Complete SaaS platform with CRM, Finance, HR, Support and Analytics — self-developed, production deployed. Multi-module architecture with real-time data and role-based access control.', link: 'https://github.com/peter1965p/plexora', accent: 'blue', tags: ['Vue 3','Nuxt 4','TypeScript','AWS DynamoDB','Supabase','CI/CD'] },
      { title: 'BlutzuckerApp', subtitle: 'Cross-Platform Diabetes Tracker', desc: 'Offline-capable desktop app (Windows, Linux, macOS) with cloud sync. Data visualization, PDF export, modular architecture — real utility, not a demo project.', link: 'https://github.com/peter1965p/BlutzuckerApp', accent: 'violet', tags: ['C#','.NET 9','Avalonia UI','Supabase','OxyPlot','QuestPDF'] },
      { title: 'sysRunner', subtitle: 'Norton Commander-Style Automation & Linux Tooling', desc: 'sysRunner — a modern Norton Commander-style file manager for the command line. Plus cachyos-dashboard-qt: Linux system overview with monitoring and logging.', link: 'https://github.com/peter1965p/sysRunner', accent: 'blue', tags: ['Python','Rust','Qt','Linux','Automation'] },
    ],
    githubBtn: 'View on GitHub', requestBtn: 'Request →',
    servicesLabel: 'Services', servicesH2: 'What I offer',
    services: [
      { title: 'Fullstack Development', desc: 'Complete web applications from database architecture to finished UI. Vue/Nuxt, Next.js, TypeScript, Tailwind — all from one source, production-ready.', tags: ['Vue 3','Nuxt 4','Next.js','TypeScript','Tailwind'], accent: 'blue' },
      { title: 'AI Integration',        desc: 'Integrating AI meaningfully into applications — as automation, as an assistant, as an intelligent interface. No hype, just real value.', tags: ['Claude API','OpenAI','LLM Orchestration','Automation'], accent: 'violet' },
      { title: 'System Architecture',   desc: 'Database design, API structure, cloud setup. I think the system as a whole — not just the surface. Scalable, maintainable, well thought-out.', tags: ['AWS','Supabase','PostgreSQL','Node.js','REST APIs'], accent: 'blue' },
    ],
    stackLabel: 'Tech Stack',
    contactLabel: 'Availability', contactH2: 'Remote First.',
    contactText: 'I work fully remote — fully equipped, self-directed and delivery-strong. On-site in the DACH region available on request.',
    contactStatus: 'Status // Open',
    contactH3: ["Let's", 'talk.'],
    contactDesc: 'You have a project that needs a developer who actually delivers? Fullstack, Cloud, AI integration — write to me.',
    contactEmailBtn: 'Send email', contactGithubBtn: 'View GitHub',
    contactAvail: 'Preferred remote — on-site on request',
    availableLabel: 'Available', footerStatus: 'System Online // paeffgen-it.de',
  },
};

const STACK = [
  { label: '.NET 9',      c: 'violet' }, { label: 'ASP.NET',    c: 'violet' }, { label: 'Avalonia UI', c: 'violet' },
  { label: 'Rust',        c: 'orange' }, { label: 'Qt',          c: 'orange' }, { label: 'Electron',    c: 'orange' }, { label: 'Linux', c: 'orange' },
  { label: 'Vue 3',       c: 'blue'   }, { label: 'Nuxt 4',     c: 'blue'   }, { label: 'Next.js',     c: 'blue'   },
  { label: 'React',       c: 'blue'   }, { label: 'TypeScript',  c: 'blue'   }, { label: 'Tailwind CSS',c: 'blue'   },
  { label: 'Node.js',     c: 'green'  }, { label: 'Python',      c: 'green'  }, { label: 'Hono',        c: 'green'  },
  { label: 'C#',          c: 'violet' },
  { label: 'Supabase',    c: 'red'    }, { label: 'PostgreSQL',  c: 'red'    }, { label: 'AWS DynamoDB',c: 'red'    }, { label: 'LibSQL', c: 'red' }, { label: 'MongoDB', c: 'red' },
  { label: 'AWS S3',      c: 'yellow' }, { label: 'AWS IAM',     c: 'yellow' }, { label: 'Cloudflare',  c: 'yellow' },
  { label: 'GitHub CI/CD',c: 'orange' }, { label: 'Docker',      c: 'orange' },
];

const TICKER = ['PLEXORA', 'BLUTZUCKERAPP', 'HEMMERSBACH', 'DELL TECHNOLOGIES', 'RWE PROJECT', 'E.ON OPS'];
const REGIONS = ['NRW', 'RLP', 'Hessen', 'BaWü', 'Saarland', 'Luxemburg', 'Remote_EU', 'Remote_DE'];

const STACK_COLOR: Record<string, string> = {
  blue:   'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  green:  'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  orange: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
  violet: 'bg-violet-500/10 text-violet-400 border border-violet-500/20',
  red:    'bg-red-500/10 text-red-400 border border-red-500/20',
  yellow: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ParticleCanvasComponent, TerminalComponent],
  template: `
<div class="min-h-screen text-white selection:bg-blue-500/30 overflow-x-hidden" style="background:#05070a;font-family:ui-monospace,SFMono-Regular,'SF Mono',Consolas,monospace">

  <!-- ── HERO ── -->
  <section class="relative w-full min-h-screen flex items-center justify-center overflow-hidden" style="background:black">
    <app-particle-canvas />
    <div class="relative z-10 w-full px-10 max-w-5xl mx-auto">

      <!-- Available badge -->
      <div class="flex items-center gap-3 mb-8 text-blue-500 text-[10px] uppercase tracking-[0.3em]">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
        </span>
        {{ t().available }}
      </div>

      <!-- H1 -->
      <div class="relative mb-12 text-center pt-4">
        <h1 class="font-black tracking-[-0.08em] leading-none select-none uppercase"
            style="font-size:clamp(4rem,12vw,9rem);background:linear-gradient(to bottom,#fed7aa,#f97316,#431407);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 70px rgba(234,88,12,.5))">
          Päffgen IT
        </h1>
        <p class="mt-6 text-slate-500 text-[11px] tracking-[1.5em] uppercase italic opacity-60">{{ t().h1sub }}</p>
      </div>

      <!-- Tagline -->
      <p class="text-xl text-zinc-300 font-light italic tracking-[0.15em] opacity-80 uppercase mb-8 leading-relaxed">
        {{ t().tagline }}
        <span class="block mt-4 text-blue-500 font-black text-xs tracking-[0.6em] not-italic">{{ t().taglineSub }}</span>
      </p>
      <p class="text-slate-400 text-sm leading-relaxed max-w-2xl mb-10 not-italic">{{ t().intro }}</p>

      <!-- Metrics -->
      <div class="grid grid-cols-2 mb-10 overflow-hidden" style="gap:1px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.05);border-radius:2px"
           [style.grid-template-columns]="'repeat(4,1fr)'">
        @for (m of t().metrics; track m.label; let i = $index) {
          <div class="px-5 py-4 transition-colors" style="background:#05070a">
            <div class="text-xl font-black text-white">
              {{ i === 1 ? uptime() : m.val }}<span class="text-blue-500 text-sm">{{ m.unit }}</span>
            </div>
            <div class="text-[9px] text-slate-600 tracking-widest mt-1">{{ m.label }}</div>
          </div>
        }
      </div>

      <!-- CTAs -->
      <div class="flex gap-4 flex-wrap">
        <a href="#kontakt" class="text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-sm transition-colors"
           style="background:#2563eb">{{ t().ctaContact }}</a>
        <a href="https://github.com/peter1965p" target="_blank"
           class="text-slate-400 text-[11px] uppercase tracking-widest px-6 py-3 rounded-sm transition-all flex items-center gap-2"
           style="border:1px solid #ea580c">
          {{ t().ctaGithub }}
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>

      <app-terminal [lines]="t().terminal" />
    </div>
  </section>

  <!-- ── TICKER ── -->
  <section style="background:#020617;padding:2rem 0;border-top:1px solid rgba(59,130,246,.2);border-bottom:1px solid rgba(59,130,246,.2);overflow:hidden">
    <div class="flex gap-16 whitespace-nowrap animate-marquee">
      @for (r of [1,2]; track r) {
        <div class="flex gap-16 shrink-0">
          @for (s of ticker; track s) {
            <span class="font-black italic text-sm tracking-[0.2em] text-white opacity-20">
              {{ s }} <span class="text-blue-500 mx-2">/</span>
            </span>
          }
        </div>
      }
    </div>
  </section>

  <!-- ── ÜBER MICH ── -->
  <section id="about" class="w-full px-10 py-24 border-b border-white/5">
    <div class="flex flex-col lg:flex-row gap-16 items-start">
      <div class="w-full lg:w-2/5">
        <p class="text-[10px] text-blue-500 tracking-[0.3em] uppercase mb-4">{{ t().aboutLabel }}</p>
        <h2 class="text-4xl font-black italic uppercase leading-none mb-6">
          {{ t().aboutH2[0] }}<br>
          <span class="text-blue-500">{{ t().aboutH2[1] }}</span><br>
          {{ t().aboutH2[2] }}
        </h2>
        <p class="text-slate-500 text-[11px] leading-relaxed uppercase tracking-tighter">{{ t().aboutText }}</p>
      </div>
      <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
        @for (card of t().aboutCards; track card.title; let i = $index) {
          <div class="border border-white/5 p-6 rounded-sm transition-colors group hover:border-blue-500/20" style="background:rgba(39,39,42,.3)">
            <div class="text-blue-500 mb-4 inline-block" [innerHTML]="aboutIcons[i]"></div>
            <h3 class="text-[11px] font-bold uppercase tracking-widest mb-3">{{ card.title }}</h3>
            <p class="text-slate-500 text-[10px] leading-relaxed">{{ card.desc }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- ── PROJEKTE ── -->
  <section id="projekte" class="w-full px-10 py-24 border-b border-white/5">
    <p class="text-[10px] text-blue-500 tracking-[0.3em] uppercase mb-4">{{ t().portfolioLabel }}</p>
    <h2 class="text-4xl font-black italic uppercase mb-12">
      {{ t().portfolioH2[0] }}<br><span class="text-blue-500">{{ t().portfolioH2[1] }}</span>
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-3 border border-white/5" style="divide-color:rgba(255,255,255,.05)">
      @for (p of t().projects; track p.title; let i = $index) {
        <div class="p-10 flex flex-col" style="border-right:1px solid rgba(255,255,255,.05)">
          <div class="mb-6 inline-block" [class.text-violet-400]="p.accent==='violet'" [class.text-blue-500]="p.accent==='blue'"
               [innerHTML]="projectIcons[i]"></div>
          <h3 class="text-[13px] font-bold uppercase tracking-widest mb-1">{{ p.title }}</h3>
          <p class="text-[9px] uppercase tracking-widest mb-4" [class.text-violet-500]="p.accent==='violet'" [class.text-blue-500]="p.accent==='blue'">{{ p.subtitle }}</p>
          <p class="text-slate-500 text-[10px] leading-relaxed mb-6 flex-1">{{ p.desc }}</p>
          <div class="flex flex-wrap gap-2 mb-6">
            @for (tag of p.tags; track tag) {
              <span class="text-[9px] border px-2 py-1 rounded-sm"
                    [class.text-violet-400]="p.accent==='violet'" [class.border-violet-500/20]="p.accent==='violet'"
                    [class.text-blue-400]="p.accent==='blue'"     [class.border-blue-500/20]="p.accent==='blue'">{{ tag }}</span>
            }
          </div>
          <div class="flex items-center gap-4">
            <a [href]="p.link" target="_blank" class="flex items-center gap-2 text-[10px] text-slate-500 hover:text-blue-400 uppercase tracking-widest transition-colors">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
              {{ t().githubBtn }}
            </a>
            <a href="#kontakt" class="text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-sm transition-colors"
               [class.bg-violet-600/20]="p.accent==='violet'" [class.text-violet-400]="p.accent==='violet'"
               [class.bg-blue-600/20]="p.accent==='blue'"     [class.text-blue-400]="p.accent==='blue'">
              {{ t().requestBtn }}
            </a>
          </div>
        </div>
      }
    </div>
  </section>

  <!-- ── SERVICES ── -->
  <section id="services" class="w-full px-10 py-24 border-b border-white/5">
    <p class="text-[10px] text-blue-500 tracking-[0.3em] uppercase mb-4">{{ t().servicesLabel }}</p>
    <h2 class="text-4xl font-black italic uppercase mb-12">{{ t().servicesH2 }}</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 border border-white/5">
      @for (s of t().services; track s.title; let i = $index) {
        <div class="p-10 transition-all" style="border-right:1px solid rgba(255,255,255,.05)">
          <div class="mb-6 inline-block" [class.text-violet-400]="s.accent==='violet'" [class.text-blue-500]="s.accent==='blue'"
               [innerHTML]="serviceIcons[i]"></div>
          <h3 class="text-[11px] font-bold uppercase tracking-widest mb-4">{{ s.title }}</h3>
          <p class="text-slate-500 text-[10px] leading-relaxed mb-6">{{ s.desc }}</p>
          <div class="flex flex-wrap gap-2">
            @for (tag of s.tags; track tag) {
              <span class="text-[9px] border px-2 py-1 rounded-sm"
                    [class.text-violet-400]="s.accent==='violet'" [class.border-violet-500/20]="s.accent==='violet'"
                    [class.text-blue-400]="s.accent==='blue'"     [class.border-blue-500/20]="s.accent==='blue'">{{ tag }}</span>
            }
          </div>
        </div>
      }
    </div>
  </section>

  <!-- ── STACK ── -->
  <section class="w-full py-16 border-b border-white/5 overflow-hidden">
    <p class="text-[10px] text-slate-600 tracking-[0.3em] uppercase px-10 mb-8">{{ t().stackLabel }}</p>
    <div class="flex gap-4 whitespace-nowrap animate-marquee-slow">
      @for (r of [1,2]; track r) {
        <div class="flex gap-4 shrink-0 items-center">
          @for (item of stack; track item.label) {
            <span class="text-[10px] font-mono px-4 py-1.5 rounded-full whitespace-nowrap" [class]="stackColor(item.c)">
              {{ item.label }}
            </span>
          }
        </div>
      }
    </div>
  </section>

  <!-- ── KONTAKT ── -->
  <section id="kontakt" class="w-full px-10 py-24 flex flex-col md:flex-row gap-16 items-start">
    <div class="flex-1">
      <p class="text-[10px] text-blue-500 tracking-[0.3em] uppercase mb-4">{{ t().contactLabel }}</p>
      <h2 class="text-4xl font-black italic uppercase mb-6"
          style="background:linear-gradient(to bottom,#fed7aa,#f97316,#431407);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 70px rgba(234,88,12,.5))">
        {{ t().contactH2 }}
      </h2>
      <p class="text-slate-500 text-[11px] leading-relaxed mb-6 uppercase tracking-tighter">{{ t().contactText }}</p>
      <div class="grid grid-cols-2 gap-3 text-[10px] text-slate-400 mb-8">
        @for (r of regions; track r) {
          <div class="flex items-center gap-3 border p-4 rounded transition-colors" style="border-color:rgba(37,99,235,.4)">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {{ r }}
          </div>
        }
      </div>
      <div class="flex items-center gap-2 text-[10px] text-slate-500">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" class="animate-pulse"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        {{ t().contactAvail }}
      </div>
    </div>

    <div class="flex-1 p-10 rounded relative overflow-hidden" style="background:rgba(37,99,235,.05);border:1px solid rgba(59,130,246,.2)">
      <div class="absolute top-0 right-0 px-3 py-1.5 text-white text-[9px] uppercase tracking-widest font-bold" style="background:#2563eb">
        {{ t().availableLabel }}
      </div>
      <p class="text-[10px] text-blue-500 tracking-[0.3em] uppercase mb-4">{{ t().contactStatus }}</p>
      <h3 class="text-2xl font-black italic uppercase mb-4 leading-tight">
        {{ t().contactH3[0] }}<br>{{ t().contactH3[1] }}
      </h3>
      <p class="text-slate-400 text-[11px] leading-relaxed mb-8">{{ t().contactDesc }}</p>
      <div class="space-y-3">
        <a href="mailto:peter@paeffgen-it.de"
           class="group flex items-center gap-3 text-[11px] text-white uppercase tracking-widest pb-3 hover:text-blue-400 transition-all w-fit"
           style="border-bottom:1px solid rgba(59,130,246,.3)">
          {{ t().contactEmailBtn }}
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <a href="https://github.com/peter1965p" target="_blank"
           class="group flex items-center gap-3 text-[11px] text-slate-500 uppercase tracking-widest pb-3 hover:text-blue-400 transition-all w-fit"
           style="border-bottom:1px solid rgba(255,255,255,.1)">
          {{ t().contactGithubBtn }}
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <a href="https://www.linkedin.com/in/peter-paeffgen/" target="_blank"
           class="group flex items-center gap-3 text-[11px] text-slate-500 uppercase tracking-widest pb-3 hover:text-blue-400 transition-all w-fit"
           style="border-bottom:1px solid rgba(255,255,255,.1)">
          LinkedIn
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <a href="/impressum"
           class="group flex items-center gap-3 text-[11px] text-slate-500 uppercase tracking-widest pb-3 hover:text-blue-400 transition-all w-fit"
           style="border-bottom:1px solid rgba(255,255,255,.1)">
          Impressum
        </a>
      </div>
    </div>
  </section>

  <!-- ── FOOTER ── -->
  <footer class="w-full px-10 py-10 flex flex-col md:flex-row justify-between items-center gap-4" style="border-top:1px solid rgba(255,255,255,.05)">
    <p class="text-[10px] text-slate-600 uppercase tracking-[0.4em]">
      © {{ year }} Päffgen IT // Peter Päffgen // Manderscheid, Vulkaneifel
    </p>
    <div class="flex items-center gap-2 text-[9px] text-slate-700 uppercase tracking-widest">
      <span class="relative flex h-1.5 w-1.5">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
      </span>
      {{ t().footerStatus }}
    </div>
  </footer>
</div>
  `,
})
export class HomeComponent implements OnInit, OnDestroy {
  private langSvc = inject(LangService);
  t = computed(() => I18N[this.langSvc.lang()]);

  uptime   = signal('99.9');
  year     = new Date().getFullYear();
  ticker   = TICKER;
  regions  = REGIONS;
  stack    = STACK;

  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.uptime.set((99.7 + Math.random() * 0.3).toFixed(1));
    }, 2800);
  }
  ngOnDestroy(): void { if (this.timer) clearInterval(this.timer); }

  stackColor(c: string): string { return STACK_COLOR[c] ?? ''; }

  readonly aboutIcons = [
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  ];

  readonly projectIcons = [
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
  ];

  readonly serviceIcons = [
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  ];
}
