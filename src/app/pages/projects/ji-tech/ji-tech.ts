import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';
import { LanguageService } from '../../../core/i18n/language-service';

@Component({
  selector: 'app-ji-tech',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-tech.html',
  styleUrl: './ji-tech.scss',
})
export class JiTech {
  private languageService = inject(LanguageService);
  text = this.languageService.text;
}
