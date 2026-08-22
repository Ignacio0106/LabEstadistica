import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-jstat-info',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatCardModule, MatChipsModule],
  templateUrl: './jstat.html',
  styleUrls: ['./jstat.scss'],
})
export class JstatInfoComponent {
  funciones = [
    {
      nombre: 'jStat.mean(arr)',
      descripcion: 'Calcula la media aritmética de un arreglo numérico.',
      formula: 'x̄ = (Σxᵢ) / n',
      uso: 'mean()',
      categoria: 'Descriptiva',
    },
    {
      nombre: 'jStat.stdev(arr, true)',
      descripcion: 'Desviación estándar muestral con corrección de Bessel (denominador n−1).',
      formula: 's = √[ Σ(xᵢ−x̄)² / (n−1) ]',
      uso: 'sampleStd()',
      categoria: 'Descriptiva',
    },
    {
      nombre: 'jStat.variance(arr, true)',
      descripcion: 'Varianza muestral. Usada para verificar si una variable tiene dispersión antes de calcular correlación.',
      formula: 's² = Σ(xᵢ−x̄)² / (n−1)',
      uso: 'Guarda en pearson()',
      categoria: 'Descriptiva',
    },
    {
      nombre: 'jStat.corrcoeff(x, y)',
      descripcion: 'Correlación lineal de Pearson entre dos variables. Resultado en [−1, 1].',
      formula: 'r = Σ[(xᵢ−x̄)(yᵢ−ȳ)] / √[Σ(xᵢ−x̄)²·Σ(yᵢ−ȳ)²]',
      uso: 'pearson()',
      categoria: 'Correlación',
    },
    {
      nombre: 'jStat.studentt.inv(p, df)',
      descripcion: 'Inversa de la CDF de la distribución t de Student. Devuelve el valor crítico t* dado un cuantil y grados de libertad.',
      formula: 'P(T ≤ t*) = p',
      uso: 'intervaloConfianzaEstatura()',
      categoria: 'Inferencial',
    },
    {
      nombre: 'jStat.normal.inv(p, 0, 1)',
      descripcion: 'Inversa de la CDF normal estándar (μ=0, σ=1). Devuelve el valor crítico Z* para una probabilidad acumulada p.',
      formula: 'P(Z ≤ z*) = p',
      uso: 'pruebaHipotesisImc()',
      categoria: 'Inferencial',
    },
  ];

  categoriaColor: Record<string, string> = {
    Descriptiva: 'cat-desc',
    Correlación: 'cat-corr',
    Inferencial: 'cat-inf',
  };

  comparacion = [
    { aspecto: 'Media aritmética', antes: 'reduce() manual', despues: 'jStat.mean(arr)' },
    { aspecto: 'Desviación muestral', antes: 'Bucle + sqrt manual', despues: 'jStat.stdev(arr, true)' },
    { aspecto: 'Correlación de Pearson', antes: '12 líneas de bucle', despues: 'jStat.corrcoeff(x, y)' },
    { aspecto: 'CDF t de Student', antes: 'betai + betacf + logGamma', despues: 'jStat.studentt.inv(p, df)' },
    { aspecto: 'Inversa normal (Z crítico)', antes: 'Aprox. racional Beasley-Springer', despues: 'jStat.normal.inv(p, 0, 1)' },
    { aspecto: 'Inversa t de Student', antes: 'Búsqueda binaria 100 iteraciones', despues: 'jStat.studentt.inv(p, df)' },
  ];
}