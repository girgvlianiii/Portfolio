import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';
import { LanguageService } from '../../../core/i18n/language-service';
import { SeoService } from '../../../shared/services/seo';

@Component({
  selector: 'app-ji-lodge',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-lodge.html',
  styleUrl: './ji-lodge.scss',
})
export class JiLodge implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('jiLodge — Hotel Booking App | jiggy®');

    this.seo.updateMeta(
      'Explore jiLodge, a hotel booking application built with Angular, TypeScript, SCSS and REST API integration by Grigol Girgvliani.',
    );

    this.seo.updateOpenGraph(
      'jiLodge — Hotel Booking App | jiggy®',
      'A modern hotel booking experience designed and developed with Angular and TypeScript.',
    );
  }

  text = this.languageService.text;
}
