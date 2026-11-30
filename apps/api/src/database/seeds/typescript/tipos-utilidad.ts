import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const tiposUtilidad: SeedLesson = {
  title: 'Tipos de utilidad',
  xpReward: 10,
  contentMarkdown: md`
# Tipos de utilidad

TypeScript trae tipos que **transforman otros tipos**. Evitan que escribas la misma interfaz varias veces con pequeñas diferencias.

Partimos de esta interfaz:

§§§typescript
interface Usuario {
id: number;
nombre: string;
correo: string;
}
§§§

## Partial

Todas las propiedades pasan a **opcionales**. Ideal para actualizar solo algunos campos:

§§§typescript
function actualizar(u: Usuario, cambios: Partial<Usuario>): Usuario {
return { ...u, ...cambios };
}
§§§

## Pick y Omit

§§§typescript
type Resumen = Pick<Usuario, "id" | "nombre">; // solo id y nombre
type SinId = Omit<Usuario, "id">; // todo menos id
§§§

- §Pick§ **elige** propiedades.
- §Omit§ las **quita**.

Es muy común usar §Omit§ para el objeto que aún no tiene identificador.

## Record

Describe un objeto cuyas claves son de un tipo y sus valores de otro:

§§§typescript
type Nivel = "bajo" | "medio" | "alto";

const puntos: Record<Nivel, number> = {
bajo: 1,
medio: 5,
alto: 10,
};
§§§

Si olvidas una clave, el compilador avisa.

## Readonly

§§§typescript
const fijo: Readonly<Usuario> = { id: 1, nombre: "Ana", correo: "a@m.com" };
fijo.nombre = "Eva"; // Error: es de solo lectura
§§§

## Required

Lo contrario de §Partial§: vuelve obligatorias las propiedades opcionales.

## Recuerda

- Estos tipos solo existen al compilar: no cambian cómo se ejecuta el programa.
- Si cambias §Usuario§, los tipos derivados se actualizan solos.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Cuál de estos valores es válido para `Partial<Usuario>`?',
      difficulty: 1,
      payload: {
        code: 'interface Usuario {\n  id: number;\n  nombre: string;\n}',
        options: ['{ edad: 3 }', '{ nombre: "Ana" }', '{ id: "uno" }', '"Ana"'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué propiedades tiene `R`?',
      difficulty: 2,
      payload: {
        code: 'interface P { a: number; b: string; c: boolean; }\ntype R = Omit<P, "b">;',
        options: ['solo b', 'a y c', 'a, b y c', 'ninguna'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué hace el compilador con este objeto?',
      difficulty: 2,
      payload: {
        code: 'type Nivel = "bajo" | "alto";\nconst p: Record<Nivel, number> = { bajo: 1 };',
        options: [
          'Lo acepta',
          'Marca un error: falta la clave alto',
          'Rellena alto con 0',
          'Marca un error: bajo sobra',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Crea un tipo que tenga solo `id` y `nombre` de `Usuario`.',
      difficulty: 2,
      payload: {
        template: 'type Resumen = {{0}}<Usuario, "id" | "nombre">;',
        blanks: ['Pick'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error. ¿Qué línea lo causa?',
      difficulty: 2,
      payload: {
        lines: [
          'interface Nota { titulo: string; }',
          'const n: Readonly<Nota> = { titulo: "A" };',
          'n.titulo = "B";',
          'console.log(n.titulo);',
        ],
        buggyLineIndex: 2,
        explanation:
          'Readonly hace que las propiedades no se puedan reasignar.',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas: tipo derivado, objeto y salida.',
      difficulty: 2,
      payload: {
        blocks: [
          'interface U { id: number; nombre: string; }',
          'type SinId = Omit<U, "id">;',
          'const nuevo: SinId = { nombre: "Ana" };',
          'console.log(nuevo.nombre);',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un nombre y un correo. Con `Omit`, crea el usuario sin `id` y luego complétalo con `id: 1`. Imprime `1 <nombre> <correo>`.',
      starterCode: `${ENTRADA}interface Usuario {\n  id: number;\n  nombre: string;\n  correo: string;\n}\n\nconst datos: Omit<Usuario, 'id'> = { nombre: lineas[0], correo: lineas[1] };\n// TODO\n`,
      solution: `${ENTRADA}interface Usuario {\n  id: number;\n  nombre: string;\n  correo: string;\n}\n\nconst datos: Omit<Usuario, 'id'> = { nombre: lineas[0], correo: lineas[1] };\nconst usuario: Usuario = { id: 1, ...datos };\nconsole.log(\`\${usuario.id} \${usuario.nombre} \${usuario.correo}\`);\n`,
      difficulty: 2,
      testCases: [
        {
          input: 'Ana\na@m.com',
          expectedOutput: '1 Ana a@m.com',
          isHidden: false,
        },
        {
          input: 'Luis\nl@m.com',
          expectedOutput: '1 Luis l@m.com',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un nivel (`bajo`, `medio` o `alto`) e imprime sus puntos usando un `Record` (1, 5 y 10).',
      starterCode: `${ENTRADA}type Nivel = 'bajo' | 'medio' | 'alto';\n\nconst nivel = lineas[0] as Nivel;\n// TODO\n`,
      solution: `${ENTRADA}type Nivel = 'bajo' | 'medio' | 'alto';\n\nconst nivel = lineas[0] as Nivel;\nconst puntos: Record<Nivel, number> = { bajo: 1, medio: 5, alto: 10 };\nconsole.log(puntos[nivel]);\n`,
      difficulty: 2,
      testCases: [
        { input: 'bajo', expectedOutput: '1', isHidden: false },
        { input: 'medio', expectedOutput: '5', isHidden: false },
        { input: 'alto', expectedOutput: '10', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee nombre, precio y stock (líneas 1 a 3) y luego un nuevo precio (línea 4). Actualiza solo el precio con `Partial` e imprime `<nombre> <precio> <stock>`.',
      starterCode: `${ENTRADA}interface Producto {\n  nombre: string;\n  precio: number;\n  stock: number;\n}\n\nfunction actualizar(p: Producto, cambios: Partial<Producto>): Producto {\n  // TODO\n}\n\nconst base: Producto = { nombre: lineas[0], precio: Number(lineas[1]), stock: Number(lineas[2]) };\nconst nuevo: Producto = actualizar(base, { precio: Number(lineas[3]) });\nconsole.log(\`\${nuevo.nombre} \${nuevo.precio} \${nuevo.stock}\`);\n`,
      solution: `${ENTRADA}interface Producto {\n  nombre: string;\n  precio: number;\n  stock: number;\n}\n\nfunction actualizar(p: Producto, cambios: Partial<Producto>): Producto {\n  return { ...p, ...cambios };\n}\n\nconst base: Producto = { nombre: lineas[0], precio: Number(lineas[1]), stock: Number(lineas[2]) };\nconst nuevo: Producto = actualizar(base, { precio: Number(lineas[3]) });\nconsole.log(\`\${nuevo.nombre} \${nuevo.precio} \${nuevo.stock}\`);\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'lapiz\n500\n10\n650',
          expectedOutput: 'lapiz 650 10',
          isHidden: false,
        },
        {
          input: 'regla\n900\n3\n800',
          expectedOutput: 'regla 800 3',
          isHidden: false,
        },
        {
          input: 'goma\n100\n0\n100',
          expectedOutput: 'goma 100 0',
          isHidden: true,
        },
      ],
    },
  ],
};
