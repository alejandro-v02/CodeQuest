import type { SeedModule } from '../curriculum.data';
import { plantillasFuncion } from './plantillas-funcion';
import { plantillasClase } from './plantillas-clase';
import { punterosInteligentes } from './punteros-inteligentes';
import { proyectoAgenda } from './proyecto-agenda';

export const moduloModerno: SeedModule = {
  title: 'C++ moderno',
  lessons: [
    plantillasFuncion,
    plantillasClase,
    punterosInteligentes,
    proyectoAgenda,
  ],
};
