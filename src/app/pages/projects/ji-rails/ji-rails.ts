import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';

@Component({
  selector: 'app-ji-rails',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-rails.html',
  styleUrl: './ji-rails.scss',
})
export class JiRails {}