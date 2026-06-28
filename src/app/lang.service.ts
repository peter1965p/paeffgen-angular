import { Injectable, signal } from '@angular/core';

export type Lang = 'de' | 'en';
const KEY = 'paeffgen-lang';

@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>('de');

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(KEY) as Lang | null;
      if (saved === 'de' || saved === 'en') this.lang.set(saved);
    }
  }

  toggle() {
    const next: Lang = this.lang() === 'de' ? 'en' : 'de';
    this.lang.set(next);
    localStorage.setItem(KEY, next);
  }
}
