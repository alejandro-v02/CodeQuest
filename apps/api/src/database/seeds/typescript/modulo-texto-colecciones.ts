import type { SeedModule } from '../curriculum.data';
import { cadenasPlantillas } from './cadenas-plantillas';
import { metodosTexto } from './metodos-texto';
import { mapas } from './mapas';
import { conjuntos } from './conjuntos';

export const moduloTextoColecciones: SeedModule = {
  title: 'Texto y colecciones',
  lessons: [cadenasPlantillas, metodosTexto, mapas, conjuntos],
};
