import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import { IntervaloConfianzaEstatura } from '../../../core/models/estadistica.model';

@Component({
  selector: 'app-intervalo-confianza',
  standalone: true,
  imports: [
    CommonModule, DecimalPipe, FormsModule, MatCardModule, MatProgressSpinnerModule,
    MatIconModule, MatSliderModule, MatFormFieldModule, MatButtonModule,
  ],
  templateUrl: './intervalo-confianza.html',
  styleUrl: './intervalo-confianza.css',
})
export class IntervaloConfianza implements OnInit {
  private readonly svc = inject(EstadisticaService);
  cargando = signal(false);
  error = signal<string | null>(null);
  nivelConfianza = signal(95);
  intervalo = signal<IntervaloConfianzaEstatura | null>(null);

  ngOnInit(): void {
    this.actualizar();
  }

  actualizar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.svc.intervaloConfianza(this.nivelConfianza()).subscribe({
      next: (res) => { this.intervalo.set(res.data); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.message ?? 'Error al calcular.'); this.cargando.set(false); },
    });
  }

  onSliderChange(valor: number): void {
    this.nivelConfianza.set(valor);
    this.actualizar();
  }
}
