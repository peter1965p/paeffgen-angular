import { Component, inject, signal } from '@angular/core';
import { LangService } from './lang.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <header class="fixed top-0 left-0 w-full z-[100] px-6 py-4 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/5">
      <!-- LOGO -->
      <a href="/" class="flex items-center gap-2 group">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b33927" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="group-hover:rotate-12 transition-transform" style="transition:transform .2s">
          <polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line>
        </svg>
        <span class="text-sm font-black italic uppercase tracking-tighter text-white">
          Päffgen <span style="color:#b33927">IT</span>
        </span>
      </a>

      <!-- DESKTOP NAV -->
      <nav class="hidden md:flex items-center gap-8">
        @for (link of links(); track link.href) {
          <a [href]="link.href"
            class="text-[9px] font-black uppercase tracking-[0.4em] transition-all hover:text-white text-slate-500">
            {{ link.label }}
          </a>
        }
        <!-- DE/EN Toggle -->
        <button (click)="lang.toggle()"
          class="text-[9px] font-black uppercase tracking-[0.3em] border border-white/10 px-2 py-1 hover:border-white/30 transition-all">
          <span [class.text-white]="lang.lang() === 'de'" [class.text-slate-600]="lang.lang() !== 'de'">DE</span>
          <span class="text-slate-700 mx-1">/</span>
          <span [class.text-white]="lang.lang() === 'en'" [class.text-slate-600]="lang.lang() !== 'en'">EN</span>
        </button>
      </nav>

      <!-- MOBILE TRIGGER -->
      <button class="md:hidden p-2 text-white" (click)="menuOpen.set(!menuOpen())">
        @if (menuOpen()) {
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        } @else {
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        }
      </button>

      <!-- MOBILE OVERLAY -->
      <div class="fixed inset-0 bg-black z-[90] flex flex-col transition-all duration-500"
           [style.transform]="menuOpen() ? 'translateX(0)' : 'translateX(100%)'"
           [style.opacity]="menuOpen() ? '1' : '0'">
        <div class="absolute top-0 right-0 w-64 h-64 opacity-10 -z-10" style="background:#b33927;filter:blur(100px)"></div>
        <div class="flex flex-col h-full p-10 pt-32">
          <p class="text-[8px] font-mono uppercase tracking-[0.6em] mb-10" style="color:#b33927">System Menu // Uplink Active</p>
          <div class="flex flex-col gap-2">
            @for (link of links(); track link.href) {
              <a [href]="link.href" (click)="menuOpen.set(false)"
                class="group flex items-center justify-between border-b border-white/5 py-5 transition-all">
                <span class="text-4xl font-black italic uppercase tracking-tighter text-white group-hover:text-[#b33927] transition-colors">{{ link.label }}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
              </a>
            }
          </div>
          <div class="mt-6">
            <button (click)="lang.toggle()" class="text-[9px] font-black uppercase tracking-[0.3em] border border-white/10 px-3 py-2 hover:border-white/30 transition-all">
              <span [class.text-white]="lang.lang() === 'de'" [class.text-slate-600]="lang.lang() !== 'de'">DE</span>
              <span class="text-slate-700 mx-1">/</span>
              <span [class.text-white]="lang.lang() === 'en'" [class.text-slate-600]="lang.lang() !== 'en'">EN</span>
            </button>
          </div>
          <div class="mt-auto border-t border-white/5 pt-8 flex items-center justify-between text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
            <span>Node: paeffgen-it.de</span><span>v4.0.0</span>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  lang    = inject(LangService);
  menuOpen = signal(false);

  links = () => {
    const l = this.lang.lang();
    return [
      { href: '/',       label: l === 'de' ? 'Home'       : 'Home' },
      { href: '#about',  label: l === 'de' ? 'About'      : 'About' },
      { href: '#contact',label: l === 'de' ? 'Kontakt'    : 'Contact' },
      { href: '/impressum', label: l === 'de' ? 'Impressum' : 'Legal' },
    ];
  };
}
