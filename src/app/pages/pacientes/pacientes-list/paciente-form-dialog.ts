import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { PacienteService } from '../../../core/services/paciente.service';
import {
  ESTADOS_CIVILES,
  Paciente,
  PacienteCreateDto,
} from '../../../core/models/paciente.model';

const PACIENTE_VACIO: PacienteCreateDto = {
  nombre: '',
  edad: 30,
  sexo: 'F',
  estatura: 1.65,
  peso: 65,
  sistolica: 120,
  diastolica: 80,
  horasTrabajo: 8,
  estadoCivil: 'SOLTERO',
  profesion: '',
};

export interface PacienteFormData {
  paciente: Paciente | null;
}

@Component({
  selector: 'app-paciente-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
  ],
  templateUrl: './paciente-form-dialog.html',
  styleUrl: './paciente-form-dialog.css',
})
export class PacienteFormDialog {
  private readonly dialogRef = inject(MatDialogRef<PacienteFormDialog>);
  private readonly data = inject<PacienteFormData>(MAT_DIALOG_DATA);
  private readonly pacienteService = inject(PacienteService);
  private readonly snackBar = inject(MatSnackBar);

  estadosCiviles = ESTADOS_CIVILES;
  guardando = false;
  editandoId: number | null;
  form: PacienteCreateDto;

  constructor() {
    const paciente = this.data.paciente;
    if (paciente) {
      this.editandoId = paciente.id;
      this.form = {
        nombre: paciente.nombre,
        edad: paciente.edad,
        sexo: paciente.sexo,
        estatura: paciente.estatura,
        peso: paciente.peso,
        sistolica: paciente.sistolica,
        diastolica: paciente.diastolica,
        horasTrabajo: paciente.horasTrabajo,
        estadoCivil: paciente.estadoCivil,
        profesion: paciente.profesion,
      };
    } else {
      this.editandoId = null;
      this.form = { ...PACIENTE_VACIO };
    }
  }

  cancelar(): void {
    if (this.guardando) return;
    this.dialogRef.close();
  }

  guardar(): void {
    if (this.guardando) return;
    this.guardando = true;
    const dto = this.form;

    const obs =
      this.editandoId === null
        ? this.pacienteService.crear(dto)
        : this.pacienteService.actualizar(this.editandoId, dto);

    obs.subscribe({
      next: () => {
        this.guardando = false;
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.guardando = false;
        const mensaje =
          err?.error?.errors?.[0]?.message ??
          err?.error?.message ??
          'Ocurrió un error al guardar el paciente.';
        this.snackBar.open(mensaje, 'Cerrar', { duration: 4000 });
      },
    });
  }
}