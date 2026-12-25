import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';

@Component({
  selector: 'app-ji-lodge',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-lodge.html',
  styleUrl: './ji-lodge.scss',
})
export class JiLodge {}
