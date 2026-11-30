import type { SeedModule } from '../curriculum.data';
import { promesas } from './promesas';
import { asyncAwait } from './async-await';
import { tiposUtilidad } from './tipos-utilidad';
import { proyectoAnalizador } from './proyecto-analizador';

export const moduloAsincronia: SeedModule = {
  title: 'Asincronía y utilidades',
  lessons: [promesas, asyncAwait, tiposUtilidad, proyectoAnalizador],
};
