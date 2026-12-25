import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../directives/scroll-reveal';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {}
