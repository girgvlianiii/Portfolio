import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';

@Component({
  selector: 'app-about',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
