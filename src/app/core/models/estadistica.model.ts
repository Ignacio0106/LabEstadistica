export interface SobrepesoPorProfesion {
  profesion: string;
  porcentajeSobrepeso: number;
  cantidad: number;
}

export interface ResumenEstadistico {
  totalPacientes: number;
  totalHombres: number;
  totalMujeres: number;
  estatura: { general: number; hombres: number; mujeres: number };
  peso: { general: number; hombres: number; mujeres: number };
  porcentajeHipertension: { general: number; hombres: number; mujeres: number };
  sexoConMasHipertension: 'hombres' | 'mujeres' | 'igual';
  relacionHipertensionPeso: {
    pesoPromedioHipertensos: number;
    pesoPromedioNoHipertensos: number;
    correlacionPesoSistolica: number;
  };
  relacionSobrepesoTrabajo: {
    porcentajeConSobrepeso: number;
    horasPromedioConSobrepeso: number;
    horasPromedioSinSobrepeso: number;
    sobrepesoPorProfesion: SobrepesoPorProfesion[];
  };
}

export interface IntervaloConfianzaEstatura {
  nivelConfianza: number;
  mediaHombres: number;
  mediaMujeres: number;
  diferencia: number;
  errorEstandar: number;
  gradosLibertad: number;
  tCritico: number;
  limiteInferior: number;
  limiteSuperior: number;
}

export type DireccionPrueba = 'lt' | 'gt' | 'ne';

export interface PruebaHipotesisImc {
  mu0: number;
  alpha: number;
  direccion: DireccionPrueba;
  n: number;
  mediaMuestral: number;
  desviacionMuestral: number;
  estadisticoZ: number;
  zCritico: number;
  hipotesisNula: string;
  hipotesisAlterna: string;
  seRechazaH0: boolean;
  conclusion: string;
}
