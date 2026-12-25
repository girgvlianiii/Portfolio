import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
