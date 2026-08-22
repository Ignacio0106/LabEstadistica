import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import { ResumenEstadistico } from '../../../core/models/estadistica.model';
import { BarChart } from '../../../shared/bar-chart/bar-chart';

@Component({
  selector: 'app-peso',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatIconModule, BarChart],
  templateUrl: './peso.html',
  styleUrl: './peso.css',
})
export class Peso implements OnInit {
  private readonly svc = inject(EstadisticaService);
  cargando = signal(true);
  error = signal<string | null>(null);
  resumen = signal<ResumenEstadistico | null>(null);

  barras = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return [
      { etiqueta: 'General', valor: r.peso.general, color: '#8A9598' },
      { etiqueta: 'Hombres', valor: r.peso.hombres, color: '#378ADD' },
      { etiqueta: 'Mujeres', valor: r.peso.mujeres, color: '#D4537E' },
    ];
  });

  ngOnInit(): void {
    this.svc.resumen().subscribe({
      next: (res) => { this.resumen.set(res.data); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.message ?? 'Error al cargar datos.'); this.cargando.set(false); },
    });
  }
}
