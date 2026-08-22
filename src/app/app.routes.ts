import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home/home').then((m) => m.Home),
    title: 'Inicio | Laboratorio',
  },
  {
    path: 'estatura',
    loadComponent: () =>
      import('./pages/estadisticas/estatura/estatura').then((m) => m.Estatura),
    title: 'Promedio de Estatura',
  },
  {
    path: 'peso',
    loadComponent: () =>
      import('./pages/estadisticas/peso/peso').then((m) => m.Peso),
    title: 'Promedio de Peso',
  },
  {
    path: 'hipertension',
    loadComponent: () =>
      import('./pages/estadisticas/hipertension/hipertension').then(
        (m) => m.Hipertension
      ),
    title: 'Hipertension',
  },
  {
    path: 'relacion-hipertension',
    loadComponent: () =>
      import('./pages/estadisticas/relacion-hipertension/relacion-hipertension').then(
        (m) => m.RelacionHipertension
      ),
    title: 'Relacion HTA-Peso',
  },
  {
    path: 'sobrepeso-trabajo',
    loadComponent: () =>
      import('./pages/estadisticas/sobrepeso-trabajo/sobrepeso-trabajo').then(
        (m) => m.SobrepesoTrabajo
      ),
    title: 'Sobrepeso y Trabajo',
  },
  {
    path: 'intervalo-confianza',
    loadComponent: () =>
      import('./pages/estadisticas/intervalo-confianza/intervalo-confianza').then(
        (m) => m.IntervaloConfianza
      ),
    title: 'Intervalo de Confianza',
  },
  {
    path: 'prueba-hipotesis',
    loadComponent: () =>
      import('./pages/estadisticas/prueba-hipotesis/prueba-hipotesis').then(
        (m) => m.PruebaHipotesis
      ),
    title: 'Prueba de Hipotesis',
  },
  {
    path: 'pacientes',
    loadComponent: () =>
      import('./pages/pacientes/pacientes-list/pacientes-list').then(
        (m) => m.PacientesList
      ),
    title: 'Pacientes',
  },
  {
    path: 'Jstat',
    loadComponent: () =>
      import('./pages/Jstat/jstat/jstat').then(
        (m) => m.JstatInfoComponent
      ),
    title: 'Jstat',
  },
  { path: '**', redirectTo: 'home' },
];
