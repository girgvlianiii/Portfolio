import { Injectable, signal, computed, effect } from '@angular/core';
import { translations, Language } from './translations';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private currentLanguage = signal<Language>(
    (localStorage.getItem('language') as Language) || 'en',
  );

  language = this.currentLanguage.asReadonly();

  text = computed(() => translations[this.currentLanguage()]);

  constructor() {
    effect(() => {
      localStorage.setItem('language', this.currentLanguage());
      document.documentElement.lang = this.currentLanguage();
    });
  }

  setLanguage(language: Language) {
    this.currentLanguage.set(language);
  }

  toggleLanguage() {
    this.currentLanguage.update((current) => (current === 'en' ? 'ka' : 'en'));
  }
}
