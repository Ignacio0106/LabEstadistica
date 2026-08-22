export type Sexo = 'M' | 'F';

export type EstadoCivil =
  | 'SOLTERO'
  | 'CASADO'
  | 'DIVORCIADO'
  | 'UNION_LIBRE'
  | 'VIUDO';

export const ESTADOS_CIVILES: { value: EstadoCivil; label: string }[] = [
  { value: 'SOLTERO', label: 'Soltero(a)' },
  { value: 'CASADO', label: 'Casado(a)' },
  { value: 'DIVORCIADO', label: 'Divorciado(a)' },
  { value: 'UNION_LIBRE', label: 'Unión libre' },
  { value: 'VIUDO', label: 'Viudo(a)' },
];

export interface Paciente {
  id: number;
  nombre: string;
  edad: number;
  sexo: Sexo;
  estatura: number;
  peso: number;
  imc: number;
  sistolica: number;
  diastolica: number;
  horasTrabajo: number;
  estadoCivil: EstadoCivil;
  profesion: string;
  fechaRegistro: string;
  fechaActualizacion: string;
}

export interface PacienteCreateDto {
  nombre: string;
  edad: number;
  sexo: Sexo;
  estatura: number;
  peso: number;
  sistolica: number;
  diastolica: number;
  horasTrabajo: number;
  estadoCivil: EstadoCivil;
  profesion: string;
}

export type PacienteUpdateDto = Partial<PacienteCreateDto>;
