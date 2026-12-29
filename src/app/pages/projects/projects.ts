import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';
import { SeoService } from '../../shared/services/seo';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('Projects — jiggy®');

    this.seo.updateMeta(
      'Explore web development projects by Grigol Girgvliani, built with Angular, TypeScript, JavaScript and SCSS.',
    );

    this.seo.updateOpenGraph(
      'Projects — jiggy®',
      'A collection of web development projects, experiments and creative digital experiences.',
    );
  }

  text = this.languageService.text;
}
