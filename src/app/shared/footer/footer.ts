import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private languageService = inject(LanguageService);

  text = this.languageService.text;
}
