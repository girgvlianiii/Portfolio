import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';
import { SeoService } from '../../shared/services/seo';

@Component({
  selector: 'app-about',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('About Me — jiggy®');

    this.seo.updateMeta(
      'Get to know Grigol Girgvliani, a front-end developer from Tbilisi, Georgia, passionate about building creative web experiences.',
    );

    this.seo.updateOpenGraph(
      'About Me — jiggy®',
      'Get to know Grigol, his background, skills and passion for web development.',
    );
  }

  text = this.languageService.text;
}
