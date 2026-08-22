import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import { ResumenEstadistico } from '../../../core/models/estadistica.model';

@Component({
  selector: 'app-relacion-hipertension',
  standalone: true,
  imports: [CommonModule, DecimalPipe, MatCardModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './relacion-hipertension.html',
  styleUrl: './relacion-hipertension.css',
})
export class RelacionHipertension implements OnInit {
  private readonly svc = inject(EstadisticaService);
  cargando = signal(true);
  error = signal<string | null>(null);
  resumen = signal<ResumenEstadistico | null>(null);

  ngOnInit(): void {
    this.svc.resumen().subscribe({
      next: (res) => { this.resumen.set(res.data); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.message ?? 'Error al cargar datos.'); this.cargando.set(false); },
    });
  }

  fuerzaRelacion(r: number): string {
    const abs = Math.abs(r);
    if (abs < 0.3) return 'debil';
    if (abs < 0.6) return 'moderada';
    return 'fuerte';
  }
}
