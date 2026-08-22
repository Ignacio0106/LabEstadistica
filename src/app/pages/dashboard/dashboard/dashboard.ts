import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSliderModule } from '@angular/material/slider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import {
  DireccionPrueba,
  IntervaloConfianzaEstatura,
  PruebaHipotesisImc,
  ResumenEstadistico,
} from '../../../core/models/estadistica.model';
import { BarChart } from '../../../shared/bar-chart/bar-chart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DecimalPipe,
    FormsModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatSliderModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    BarChart,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly estadisticaService = inject(EstadisticaService);

  cargando = signal(true);
  error = signal<string | null>(null);
  resumen = signal<ResumenEstadistico | null>(null);

  // ---- Intervalo de confianza (nivel configurable) ----
  nivelConfianza = signal(95);
  intervalo = signal<IntervaloConfianzaEstatura | null>(null);
  errorIntervalo = signal<string | null>(null);

  // ---- Prueba de hipótesis (mu0 y alpha configurables) ----
  mu0 = signal(25);
  alpha = signal(0.05);
  direccion = signal<DireccionPrueba>('lt');
  prueba = signal<PruebaHipotesisImc | null>(null);
  errorPrueba = signal<string | null>(null);

  estaturaBarras = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return [
      { etiqueta: 'General', valor: r.estatura.general, color: '#8A9598' },
      { etiqueta: 'Hombres', valor: r.estatura.hombres, color: '#378ADD' },
      { etiqueta: 'Mujeres', valor: r.estatura.mujeres, color: '#D4537E' },
    ];
  });

  pesoBarras = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return [
      { etiqueta: 'General', valor: r.peso.general, color: '#8A9598' },
      { etiqueta: 'Hombres', valor: r.peso.hombres, color: '#378ADD' },
      { etiqueta: 'Mujeres', valor: r.peso.mujeres, color: '#D4537E' },
    ];
  });

  hipertensionBarras = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return [
      { etiqueta: 'General', valor: r.porcentajeHipertension.general, color: '#8A9598' },
      { etiqueta: 'Hombres', valor: r.porcentajeHipertension.hombres, color: '#378ADD' },
      { etiqueta: 'Mujeres', valor: r.porcentajeHipertension.mujeres, color: '#D4537E' },
    ];
  });

  sobrepesoProfesionBarras = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return r.relacionSobrepesoTrabajo.sobrepesoPorProfesion.map((p) => ({
      etiqueta: p.profesion,
      valor: p.porcentajeSobrepeso,
      color: '#0F6E56',
    }));
  });

  comparativaHipertension = computed(() => {
    const r = this.resumen();
    if (!r) return '';
    const { hombres, mujeres } = r.porcentajeHipertension;
    if (r.sexoConMasHipertension === 'hombres') {
      return `Los hombres presentan un porcentaje de hipertensión mayor que las mujeres (${hombres.toFixed(1)}% vs ${mujeres.toFixed(1)}%).`;
    }
    if (r.sexoConMasHipertension === 'mujeres') {
      return `Las mujeres presentan un porcentaje de hipertensión mayor que los hombres (${mujeres.toFixed(1)}% vs ${hombres.toFixed(1)}%).`;
    }
    return `Hombres y mujeres presentan el mismo porcentaje de hipertensión (${hombres.toFixed(1)}%).`;
  });

  ngOnInit(): void {
    this.cargarResumen();
    this.actualizarIntervalo();
    this.actualizarPrueba();
  }

  cargarResumen(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.estadisticaService.resumen().subscribe({
      next: (res) => {
        this.resumen.set(res.data);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(
          err?.error?.message ?? 'No se pudo calcular el resumen estadístico.'
        );
        this.cargando.set(false);
      },
    });
  }

  actualizarIntervalo(): void {
    this.errorIntervalo.set(null);
    this.estadisticaService.intervaloConfianza(this.nivelConfianza()).subscribe({
      next: (res) => this.intervalo.set(res.data),
      error: (err) =>
        this.errorIntervalo.set(
          err?.error?.message ?? 'No se pudo calcular el intervalo de confianza.'
        ),
    });
  }

  actualizarPrueba(): void {
    this.errorPrueba.set(null);
    this.estadisticaService
      .pruebaHipotesis(this.mu0(), this.alpha(), this.direccion())
      .subscribe({
        next: (res) => this.prueba.set(res.data),
        error: (err) =>
          this.errorPrueba.set(
            err?.error?.message ?? 'No se pudo calcular la prueba de hipótesis.'
          ),
      });
  }

  onNivelConfianzaChange(valor: number): void {
    this.nivelConfianza.set(valor);
    this.actualizarIntervalo();
  }
}
