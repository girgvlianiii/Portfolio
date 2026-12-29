import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);

  updateTitle(title: string): void {
    this.title.setTitle(title);
  }

  updateMeta(description: string): void {
    this.meta.updateTag({
      name: 'description',
      content: description,
    });
  }

  updateOpenGraph(title: string, description: string): void {
    this.meta.updateTag({
      property: 'og:title',
      content: title,
    });

    this.meta.updateTag({
      property: 'og:description',
      content: description,
    });
  }
}
