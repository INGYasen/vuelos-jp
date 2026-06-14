import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'reserva',
  },
  {
    path: 'reserva',
    loadComponent: () =>
      import('./pages/reserva/reserva.component').then((m) => m.ReservaComponent),
    title: 'Reservar vuelo',
  },
  {
    path: 'mis-reservas',
    loadComponent: () =>
      import('./pages/reservas/reservas.component').then((m) => m.ReservasComponent),
    title: 'Mis reservas',
  },
  {
    path: 'buscar',
    loadComponent: () =>
      import('./pages/buscar/buscar.component').then((m) => m.BuscarComponent),
    title: 'Buscar reserva',
  },
  { path: '**', redirectTo: 'reserva' },
];
