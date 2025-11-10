import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  {
    path: 'cliente',
    loadComponent: () => import('./pages/cliente/cliente.page').then( m => m.ClientePage)
  },
  {
    path: 'datos-cliente',
    loadComponent: () => import('./pages/datos-cliente/datos-cliente.page').then( m => m.DatosClientePage)
  },
];

