
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';
import { LanguageService } from '../../../core/i18n/language-service';
import { SeoService } from '../../../shared/services/seo';

@Component({
  selector: 'app-ji-rails',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-rails.html',
  styleUrl: './ji-rails.scss',
})
export class JiRails implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('jiRails — Train Booking App | jiggy®');

    this.seo.updateMeta(
      'Explore jiRails, a train booking application built with Angular, TypeScript, SCSS and REST API integration by Grigol Girgvliani.'
    );

    this.seo.updateOpenGraph(
      'jiRails — Train Booking App | jiggy®',
      'A modern train booking experience built with Angular and TypeScript.'
    );
  }

  text = this.languageService.text;
}
