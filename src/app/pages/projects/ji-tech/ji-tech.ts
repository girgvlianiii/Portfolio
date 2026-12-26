import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../shared/directives/scroll-reveal';

@Component({
  selector: 'app-ji-tech',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './ji-tech.html',
  styleUrl: './ji-tech.scss',
})
export class JiTech {}
