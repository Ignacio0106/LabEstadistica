import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  estadisticasLinks = [
    { path: '/estatura', label: 'Estatura', icon: 'height' },
    { path: '/peso', label: 'Peso', icon: 'monitor_weight' },
    { path: '/hipertension', label: 'Hipertension', icon: 'monitor_heart' },
    { path: '/relacion-hipertension', label: 'HTA-Peso', icon: 'balance' },
    { path: '/sobrepeso-trabajo', label: 'Sobrepeso', icon: 'work' },
    { path: '/intervalo-confianza', label: 'Intervalo Confianza', icon: 'ssid_chart' },
    { path: '/prueba-hipotesis', label: 'Prueba Hipotesis', icon: 'science' },
  ];
}
