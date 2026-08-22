import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  participantes = [
    { nombre: 'Neitan Daniel Morales Conejo', iniciales: 'NM' },
    { nombre: 'Keylin Enid Rojas Obando', iniciales: 'KR' },
    { nombre: 'Siriam Paulina Araya Alfaro', iniciales: 'SA' },
    { nombre: 'Ignacio Arroyo Soto', iniciales: 'IA' },
  ];
}
