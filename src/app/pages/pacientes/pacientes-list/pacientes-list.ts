import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { PacienteService } from '../../../core/services/paciente.service';
import { ESTADOS_CIVILES, Paciente } from '../../../core/models/paciente.model';
import { PacienteFormDialog } from './paciente-form-dialog';

@Component({
  selector: 'app-pacientes-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDialogModule,
  ],
  templateUrl: './pacientes-list.html',
  styleUrl: './pacientes-list.css',
})
export class PacientesList implements OnInit {
  private readonly pacienteService = inject(PacienteService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  pacientes = signal<Paciente[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  estadosCiviles = ESTADOS_CIVILES;

  // Filtros
  filtroProfesion = signal('');
  filtroEstadoCivil = signal('');

  displayedColumns = [
    'nombre',
    'edad',
    'sexo',
    'estatura',
    'peso',
    'imc',
    'pa',
    'horasTrabajo',
    'estadoCivil',
    'profesion',
    'acciones',
  ];

  profesiones = computed(() => {
    const set = new Set(this.pacientes().map((p) => p.profesion));
    return [...set].sort();
  });

  pacientesFiltrados = computed(() => {
    let lista = this.pacientes();
    const prof = this.filtroProfesion();
    const ec = this.filtroEstadoCivil();
    if (prof) lista = lista.filter((p) => p.profesion === prof);
    if (ec) lista = lista.filter((p) => p.estadoCivil === ec);
    return lista;
  });

  totalFiltrados = computed(() => this.pacientesFiltrados().length);
  totalPacientes = computed(() => this.pacientes().length);

  ngOnInit(): void {
    this.cargarPacientes();
  }

  cargarPacientes(): void {
    this.loading.set(true);
    this.error.set(null);
    this.pacienteService.listar().subscribe({
      next: (res) => {
        this.pacientes.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar la lista de pacientes.');
        this.loading.set(false);
      },
    });
  }

  abrirNuevo(): void {
    this.abrirDialogo(null);
  }

  abrirEdicion(p: Paciente): void {
    this.abrirDialogo(p);
  }

  private abrirDialogo(paciente: Paciente | null): void {
    const ref = this.dialog.open(PacienteFormDialog, {
      width: '640px',
      data: { paciente },
    });

    ref.afterClosed().subscribe((guardado?: boolean) => {
      if (guardado) {
        this.snackBar.open(
          paciente
            ? 'Paciente actualizado correctamente.'
            : 'Paciente registrado correctamente.',
          'Cerrar',
          { duration: 3000 }
        );
        this.cargarPacientes();
      }
    });
  }

  eliminar(p: Paciente): void {
    if (!confirm(`¿Eliminar el registro de ${p.nombre}? Esta acción no se puede deshacer.`)) {
      return;
    }
    this.pacienteService.eliminar(p.id).subscribe({
      next: () => {
        this.snackBar.open('Paciente eliminado correctamente.', 'Cerrar', { duration: 3000 });
        this.cargarPacientes();
      },
      error: () => {
        this.snackBar.open('No se pudo eliminar el paciente.', 'Cerrar', { duration: 3000 });
      },
    });
  }

  limpiarFiltros(): void {
    this.filtroProfesion.set('');
    this.filtroEstadoCivil.set('');
  }
}
