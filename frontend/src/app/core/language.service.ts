import { Injectable, signal, computed } from '@angular/core';
import { findEnglish } from './known-phrases';

export type Language = 'both' | 'bn' | 'en';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  // Change this key when the default language changes, so older saved choices do not override it
  private readonly STORAGE_KEY = 'odhikar_portal_lang_mode_v4';
  
  // Both languages are shown by default until the visitor picks a language
  readonly currentLang = signal<Language>(this.getInitialLang());

  readonly isBoth = computed(() => this.currentLang() === 'both');
  readonly isEnglish = computed(() => this.currentLang() === 'en');
  readonly isBangla = computed(() => this.currentLang() === 'bn');

  constructor() {
    this.updateHtmlLang(this.currentLang());
  }

  private getInitialLang(): Language {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = localStorage.getItem(this.STORAGE_KEY) as Language | null;
        if (saved === 'both' || saved === 'en' || saved === 'bn') {
          return saved;
        }
      }
    } catch {}
    return 'both';
  }

  setLang(lang: Language): void {
    this.currentLang.set(lang);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(this.STORAGE_KEY, lang);
        localStorage.setItem('odhikar_portal_lang', lang);
      }
      this.updateHtmlLang(lang);
    } catch {}
  }

  private updateHtmlLang(lang: Language): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'en' ? 'en' : 'bn';
    }
  }

  /**
   * Single-language text for places that cannot hold two lines (tooltips,
   * placeholders, options, compact labels). "both" mode shows Bangla.
   * For visible Bangla / English pairs use <app-bi>.
   */
  t(bnText: string, enText: string): string {
    return this.isEnglish() ? enText || bnText : bnText || enText;
  }

  /** English for standard Bangla content in English mode; any other text is returned unchanged. */
  known(bnText: string): string {
    return (this.isEnglish() && bnText && findEnglish(bnText)) || bnText;
  }

  /** Number with Bangla or Latin digits. */
  num(value: number | string): string {
    return this.isEnglish()
      ? String(value)
      : String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  }

  date(value: Date): string {
    return value.toLocaleDateString(this.isEnglish() ? 'en-GB' : 'bn-BD');
  }
}
