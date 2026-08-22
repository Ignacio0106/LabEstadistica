import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BarraDato {
  etiqueta: string;
  valor: number;
  color?: string;
}

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bar-chart.html',
  styleUrl: './bar-chart.css',
})
export class BarChart {
  @Input() datos: BarraDato[] = [];
  @Input() sufijo = '';
  @Input() decimales = 1;

  get maximo(): number {
    return Math.max(1, ...this.datos.map((d) => d.valor));
  }

  ancho(valor: number): number {
    return Math.max(2, (valor / this.maximo) * 100);
  }
}
