import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { EstadisticaService } from '../../../core/services/estadistica.service';
import { DireccionPrueba, PruebaHipotesisImc } from '../../../core/models/estadistica.model';

@Component({
  selector: 'app-prueba-hipotesis',
  standalone: true,
  imports: [
    CommonModule, DecimalPipe, FormsModule, MatCardModule, MatProgressSpinnerModule,
    MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,
  ],
  templateUrl: './prueba-hipotesis.html',
  styleUrl: './prueba-hipotesis.css',
})
export class PruebaHipotesis implements OnInit {
  private readonly svc = inject(EstadisticaService);
  cargando = signal(false);
  error = signal<string | null>(null);

  mu0 = signal(25);
  alpha = signal(0.05);
  direccion = signal<DireccionPrueba>('lt');
  prueba = signal<PruebaHipotesisImc | null>(null);

  // Campana de Gauss
  private readonly gW = 820;
  private readonly gH = 380;
  private readonly zMin = -4;
  private readonly zMax = 4;
  private readonly padL = 48;
  private readonly padR = 24;
  private readonly padT = 36;
  private readonly padB = 78;

  campana = computed(() => {
    const ph = this.prueba();
    if (!ph) return null;

    const baseY = this.gH - this.padB;
    const plotW = this.gW - this.padL - this.padR;
    const plotH = baseY - this.padT;

    const x = (z: number) => this.padL + ((z - this.zMin) / (this.zMax - this.zMin)) * plotW;
    const y = (altura: number) => baseY - altura * plotH;
    const pdf = (z: number) => Math.exp(-0.5 * z * z);
    const clampZ = (z: number) => Math.min(this.zMax, Math.max(this.zMin, z));

    const puntosCurva = (zi: number, zf: number): string => {
      const pasos = 160;
      let d = '';
      for (let i = 0; i <= pasos; i++) {
        const z = zi + ((zf - zi) * i) / pasos;
        d += `${i === 0 ? 'M' : 'L'}${x(z).toFixed(2)},${y(pdf(z)).toFixed(2)} `;
      }
      return d.trim();
    };

    const regionPath = (zi: number, zf: number): string =>
      `${puntosCurva(zi, zf)} L${x(zf).toFixed(2)},${baseY} L${x(zi).toFixed(2)},${baseY} Z`;

    const zc = ph.zCritico;
    let tramos: Array<[number, number]>;
    if (ph.direccion === 'lt') {
      tramos = [[this.zMin, clampZ(zc)]];
    } else if (ph.direccion === 'gt') {
      tramos = [[clampZ(zc), this.zMax]];
    } else {
      tramos = [
        [this.zMin, clampZ(-Math.abs(zc))],
        [clampZ(Math.abs(zc)), this.zMax],
      ];
    }

    const criticos =
      ph.direccion === 'ne' ? [-Math.abs(zc), Math.abs(zc)] : [zc];

    const ticks: Array<{ z: number; x: number }> = [];
    for (let t = this.zMin; t <= this.zMax; t++) {
      ticks.push({ z: t, x: x(t) });
    }

    const zStat = clampZ(ph.estadisticoZ);
    const fmtCritico = (v: number) => `${v > 0 ? '+' : ''}${v.toFixed(3)}`;

    return {
      w: this.gW,
      h: this.gH,
      baseY,
      padT: this.padT,
      centroX: (this.gW - this.padL - this.padR) / 2 + this.padL,
      curva: puntosCurva(this.zMin, this.zMax),
      regiones: tramos.map(([zi, zf]) => regionPath(zi, zf)),
      ticks,
      criticos: criticos.map((v) => ({
        x: x(clampZ(v)),
        texto: `Z* ${fmtCritico(v)}`,
        anclaIzq: v < 0,
      })),
      zX: x(zStat),
      zY: y(pdf(zStat)),
      zTexto: `Z = ${ph.estadisticoZ.toFixed(3)}`,
      zTextoDerecha: zStat < 0,
      seRechaza: ph.seRechazaH0,
      fueraDeRango: Math.abs(ph.estadisticoZ) > this.zMax,
    };
  });

  ngOnInit(): void {
    this.actualizar();
  }

  actualizar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.svc.pruebaHipotesis(this.mu0(), this.alpha(), this.direccion()).subscribe({
      next: (res) => { this.prueba.set(res.data); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.message ?? 'Error al calcular.'); this.cargando.set(false); },
    });
  }

  onMu0Change(valor: number): void {
    this.mu0.set(valor);
    this.actualizar();
  }

  onAlphaChange(valor: number): void {
    this.alpha.set(valor);
    this.actualizar();
  }

  onDireccionChange(valor: DireccionPrueba): void {
    this.direccion.set(valor);
    this.actualizar();
  }
}
