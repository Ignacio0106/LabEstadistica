import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  DireccionPrueba,
  IntervaloConfianzaEstatura,
  PruebaHipotesisImc,
  ResumenEstadistico,
} from '../models/estadistica.model';

@Injectable({
  providedIn: 'root',
})
export class EstadisticaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/estadistica`;

  resumen() {
    return this.http.get<ApiResponse<ResumenEstadistico>>(`${this.apiUrl}/resumen`);
  }

  intervaloConfianza(nivelConfianza: number) {
    const params = new HttpParams().set('nivel', nivelConfianza);
    return this.http.get<ApiResponse<IntervaloConfianzaEstatura>>(
      `${this.apiUrl}/intervalo-confianza`,
      { params }
    );
  }

  pruebaHipotesis(mu0: number, alpha: number, direccion: DireccionPrueba) {
    const params = new HttpParams()
      .set('mu0', mu0)
      .set('alpha', alpha)
      .set('direccion', direccion);
    return this.http.get<ApiResponse<PruebaHipotesisImc>>(
      `${this.apiUrl}/prueba-hipotesis`,
      { params }
    );
  }
}
