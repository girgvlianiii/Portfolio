import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private languageService = inject(LanguageService);

  text = this.languageService.text;
}
