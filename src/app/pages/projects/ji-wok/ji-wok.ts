import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/i18n/language-service';

@Component({
  selector: 'app-ji-wok',
  imports: [RouterLink],
  templateUrl: './ji-wok.html',
  styleUrl: './ji-wok.scss',
})
export class JiWok {
  private languageService = inject(LanguageService);
  text = this.languageService.text;
}
