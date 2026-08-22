import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  Paciente,
  PacienteCreateDto,
  PacienteUpdateDto,
} from '../models/paciente.model';

@Injectable({
  providedIn: 'root',
})
export class PacienteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/paciente`;

  listar() {
    return this.http.get<ApiResponse<Paciente[]>>(this.apiUrl);
  }

  obtenerPorId(id: number) {
    return this.http.get<ApiResponse<Paciente>>(`${this.apiUrl}/${id}`);
  }

  crear(dto: PacienteCreateDto) {
    return this.http.post<ApiResponse<Paciente>>(this.apiUrl, dto);
  }

  actualizar(id: number, dto: PacienteUpdateDto) {
    return this.http.put<ApiResponse<Paciente>>(`${this.apiUrl}/${id}`, dto);
  }

  eliminar(id: number) {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/${id}`);
  }
}
