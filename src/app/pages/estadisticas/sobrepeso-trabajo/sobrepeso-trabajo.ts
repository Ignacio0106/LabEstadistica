import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import { ResumenEstadistico } from '../../../core/models/estadistica.model';
import { BarChart } from '../../../shared/bar-chart/bar-chart';

@Component({
  selector: 'app-sobrepeso-trabajo',
  standalone: true,
  imports: [CommonModule, DecimalPipe, MatCardModule, MatProgressSpinnerModule, MatIconModule, BarChart],
  templateUrl: './sobrepeso-trabajo.html',
  styleUrl: './sobrepeso-trabajo.css',
})
export class SobrepesoTrabajo implements OnInit {
  private readonly svc = inject(EstadisticaService);
  cargando = signal(true);
  error = signal<string | null>(null);
  resumen = signal<ResumenEstadistico | null>(null);

  barrasProfesion = computed(() => {
    const r = this.resumen();
    if (!r) return [];
    return r.relacionSobrepesoTrabajo.sobrepesoPorProfesion.map((p) => ({
      etiqueta: p.profesion,
      valor: p.porcentajeSobrepeso,
      color: '#0F6E56',
    }));
  });

  ngOnInit(): void {
    this.svc.resumen().subscribe({
      next: (res) => { this.resumen.set(res.data); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.message ?? 'Error al cargar datos.'); this.cargando.set(false); },
    });
  }
}
