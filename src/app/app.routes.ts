import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((p) => p.Home) },
  {
    path: 'projects',
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/projects/projects').then((p) => p.Projects),
      },
      {
        path: 'ji-lodge',
        loadComponent: () => import('./pages/projects/ji-lodge/ji-lodge').then((p) => p.JiLodge),
      },
      {
        path: 'ji-tech',
        loadComponent: () => import('./pages/projects/ji-tech/ji-tech').then((p) => p.JiTech),
      },

      {
        path: 'ji-rails',
        loadComponent: () => import('./pages/projects/ji-rails/ji-rails').then((p) => p.JiRails),
      },

      {
        path: 'ji-wok',
        loadComponent: () => import('./pages/projects/ji-wok/ji-wok').then((p) => p.JiWok),
      },
    ],
  },
  { path: 'about', loadComponent: () => import('./pages/about/about').then((p) => p.About) },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((p) => p.Contact),
  },
];
