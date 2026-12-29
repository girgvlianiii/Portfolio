
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';
import { LanguageService } from '../../../core/i18n/language-service';
import { SeoService } from '../../../shared/services/seo';

@Component({
  selector: 'app-ji-tech',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-tech.html',
  styleUrl: './ji-tech.scss',
})
export class JiTech implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('jiTech — Tech Store | jiggy®');

    this.seo.updateMeta(
      'Explore jiTech, an Angular-based technology store project built with TypeScript, SCSS and REST API integration by Grigol Girgvliani.'
    );

    this.seo.updateOpenGraph(
      'jiTech — Tech Store | jiggy®',
      'A modern technology e-commerce experience built with Angular and TypeScript.'
    );
  }

  text = this.languageService.text;
}
