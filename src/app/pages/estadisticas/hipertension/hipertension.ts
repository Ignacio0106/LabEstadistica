import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import { ResumenEstadistico } from '../../../core/models/estadistica.model';
import { BarChart } from '../../../shared/bar-chart/bar-chart';

@Component({
  selector: 'app-hipertension',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatIconModule, BarChart],
  templateUrl: './hipertension.html',
  styleUrl: './hipertension.css',
})
export class Hipertension implements OnInit {
  private readonly svc = inject(EstadisticaService);
  cargando = signal(true);
  error = signal<string | null>(null);
  resumen = signal<ResumenEstadistico | null>(null);

  barras = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return [
      { etiqueta: 'General', valor: r.porcentajeHipertension.general, color: '#8A9598' },
      { etiqueta: 'Hombres', valor: r.porcentajeHipertension.hombres, color: '#378ADD' },
      { etiqueta: 'Mujeres', valor: r.porcentajeHipertension.mujeres, color: '#D4537E' },
    ];
  });

  comparativa = computed(() => {
    const r = this.resumen();
    if (!r) return '';
    const { hombres, mujeres } = r.porcentajeHipertension;
    if (r.sexoConMasHipertension === 'hombres')
      return `Los hombres presentan un porcentaje de hipertension mayor que las mujeres (${hombres.toFixed(1)}% vs ${mujeres.toFixed(1)}%).`;
    if (r.sexoConMasHipertension === 'mujeres')
      return `Las mujeres presentan un porcentaje de hipertension mayor que los hombres (${mujeres.toFixed(1)}% vs ${hombres.toFixed(1)}%).`;
    return `Hombres y mujeres presentan el mismo porcentaje de hipertension (${hombres.toFixed(1)}%).`;
  });

  ngOnInit(): void {
    this.svc.resumen().subscribe({
      next: (res) => { this.resumen.set(res.data); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.message ?? 'Error al cargar datos.'); this.cargando.set(false); },
    });
  }
}
