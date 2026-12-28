import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';

@Component({
  selector: 'app-about',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  private languageService = inject(LanguageService);

  text = this.languageService.text;
}
