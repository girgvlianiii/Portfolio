import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { LanguageService } from '../../core/i18n/language-service';
import { SeoService } from '../../shared/services/seo';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('jiggy® — Front-End Developer & Web Portfolio');

    this.seo.updateMeta(
      'Explore Grigol Girgvliani’s portfolio, featuring creative web projects built with Angular, TypeScript, JavaScript and SCSS.',
    );

    this.seo.updateOpenGraph(
      'jiggy® — Front-End Developer',
      'Curious mind. Creative approach. Code that works. Explore my web development projects.',
    );
  }

  text = this.languageService.text;
}
