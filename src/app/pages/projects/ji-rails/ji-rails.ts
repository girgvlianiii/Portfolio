import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';
import { LanguageService } from '../../../core/i18n/language-service';

@Component({
  selector: 'app-ji-rails',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-rails.html',
  styleUrl: './ji-rails.scss',
})
export class JiRails {
  private languageService = inject(LanguageService);
  text = this.languageService.text;
}
