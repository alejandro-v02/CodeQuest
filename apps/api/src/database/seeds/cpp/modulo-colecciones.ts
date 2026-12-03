import type { SeedModule } from '../curriculum.data';
import { mapas } from './mapas';
import { conjuntos } from './conjuntos';
import { algoritmosOrdenar } from './algoritmos-ordenar';
import { algoritmosTransformar } from './algoritmos-transformar';

export const moduloColecciones: SeedModule = {
  title: 'Colecciones y algoritmos',
  lessons: [mapas, conjuntos, algoritmosOrdenar, algoritmosTransformar],
};
