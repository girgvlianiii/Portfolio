import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/i18n/language-service';
import { SeoService } from '../../../shared/services/seo';

@Component({
  selector: 'app-ji-wok',
  imports: [RouterLink],
  templateUrl: './ji-wok.html',
  styleUrl: './ji-wok.scss',
})
export class JiWok implements OnInit {
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('jiWok — Coming Soon | jiggy®');

    this.seo.updateMeta(
      'A new restaurant website project is currently in development by Grigol Girgvliani.',
    );

    this.seo.updateOpenGraph(
      'jiWok — Coming Soon | jiggy®',
      'Something tasty is cooking. A new restaurant website project is coming soon.',
    );
  }

  text = this.languageService.text;
}
