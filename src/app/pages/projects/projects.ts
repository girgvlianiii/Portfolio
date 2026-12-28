import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private languageService = inject(LanguageService);

  text = this.languageService.text;
}
