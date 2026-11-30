import type { SeedModule } from '../curriculum.data';
import { moduloTipos } from './modulo-tipos';
import { moduloFunciones } from './modulo-funciones';
import { moduloObjetos } from './modulo-objetos';
import { moduloErrores } from './modulo-errores';
import { moduloProyectos } from './modulo-proyectos';
import { moduloTextoColecciones } from './modulo-texto-colecciones';
import { moduloAsincronia } from './modulo-asincronia';

// Order here is the order in the app. Only ever append: seed.ts matches
// modules by position, so inserting in the middle would overwrite rows that
// users already have progress on.
export const typescriptExtraModules: SeedModule[] = [
  moduloTipos,
  moduloFunciones,
  moduloObjetos,
  moduloErrores,
  moduloProyectos,
  moduloTextoColecciones,
  moduloAsincronia,
];
