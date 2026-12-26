import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {}
