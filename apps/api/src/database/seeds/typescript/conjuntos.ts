import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const conjuntos: SeedLesson = {
  title: 'Set',
  xpReward: 10,
  contentMarkdown: md`
# Set

Un **Set** (conjunto) guarda valores **sin repetir**. Sirve para quitar duplicados y para preguntar rápido si algo ya está.

## Crear y usar

§§§typescript
const vistos = new Set<string>();

vistos.add("ana");
vistos.add("luis");
vistos.add("ana"); // ya estaba: no se agrega otra vez

vistos.size; // 2
vistos.has("ana"); // true
vistos.delete("luis");
§§§

§Set<string>§ solo admite textos: §vistos.add(5)§ no compila.

## Quitar duplicados

§§§typescript
const numeros: number[] = [3, 1, 3, 2, 1];
const unicos: number[] = Array.from(new Set<number>(numeros)); // [3, 1, 2]
§§§

El Set conserva el orden en que apareció cada valor por primera vez.

## Recorrer

§§§typescript
vistos.forEach((nombre: string) => console.log(nombre));

for (const nombre of Array.from(vistos)) {
console.log(nombre);
}
§§§

En este entorno no se puede usar §for...of§ ni §[...conjunto]§ directamente sobre un Set: conviértelo con §Array.from(...)§.

## Operaciones entre conjuntos

§§§typescript
const a: number[] = [1, 2, 3];
const b = new Set<number>([2, 3, 4]);

const comunes: number[] = a.filter((x: number) => b.has(x)); // [2, 3]
const soloEnA: number[] = a.filter((x: number) => !b.has(x)); // [1]
const union: number[] = Array.from(new Set<number>(a.concat(Array.from(b))));
§§§

- **Intersección:** lo que está en los dos.
- **Diferencia:** lo que está en uno y no en el otro.
- **Unión:** todo, sin repetir.

## Recuerda

- §add§ ignora los repetidos.
- §has§ responde si el valor está, mucho más rápido que recorrer un array grande.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'const s = new Set<number>([1, 2, 2, 3, 3, 3]);\nconsole.log(s.size);',
        options: ['6', '3', '1', '2'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const u: number[] = Array.from(new Set<number>([3, 1, 3, 2]));\nconsole.log(u.join(","));',
        options: ['1,2,3', '3,1,2', '3,1,3,2', '3,2,1'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Agrega un valor y pregunta si está.',
      difficulty: 1,
      payload: {
        template: 'vistos.{{0}}("ana");\nconsole.log(vistos.{{1}}("ana"));',
        blanks: ['add', 'has'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error de tipos. ¿Qué línea lo causa?',
      difficulty: 2,
      payload: {
        lines: [
          'const ids = new Set<number>();',
          'ids.add(1);',
          'ids.add("2");',
          'console.log(ids.size);',
        ],
        buggyLineIndex: 2,
        explanation: 'El Set es de numbers; "2" es un string.',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que quitan los duplicados de un array y lo imprimen.',
      difficulty: 2,
      payload: {
        blocks: [
          'const datos: number[] = [4, 4, 5];',
          'const conjunto = new Set<number>(datos);',
          'const unicos: number[] = Array.from(conjunto);',
          'console.log(unicos.join(" "));',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee una línea de números separados por espacio e imprímelos sin repetidos, en orden de primera aparición.',
      starterCode: `${ENTRADA}const numeros: number[] = lineas[0].split(' ').map(Number);\n`,
      solution: `${ENTRADA}const numeros: number[] = lineas[0].split(' ').map(Number);\nconsole.log(Array.from(new Set<number>(numeros)).join(' '));\n`,
      difficulty: 1,
      testCases: [
        { input: '3 1 3 2 1', expectedOutput: '3 1 2', isHidden: false },
        { input: '5 5 5', expectedOutput: '5', isHidden: false },
        { input: '1 2 3', expectedOutput: '1 2 3', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee dos líneas de números. Imprime los que están en **las dos**, en el orden de la primera y sin repetir. Si no hay, imprime `ninguno`.',
      starterCode: `${ENTRADA}const a: number[] = lineas[0].split(' ').map(Number);\nconst b = new Set<number>(lineas[1].split(' ').map(Number));\n`,
      solution: `${ENTRADA}const a: number[] = lineas[0].split(' ').map(Number);\nconst b = new Set<number>(lineas[1].split(' ').map(Number));\nconst comunes: number[] = Array.from(new Set<number>(a)).filter((x: number) => b.has(x));\nconsole.log(comunes.length > 0 ? comunes.join(' ') : 'ninguno');\n`,
      difficulty: 3,
      testCases: [
        { input: '1 2 3\n2 3 4', expectedOutput: '2 3', isHidden: false },
        { input: '1 2\n3 4', expectedOutput: 'ninguno', isHidden: false },
        { input: '5 5 6\n6 5', expectedOutput: '5 6', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una palabra e imprime `repetidas` si alguna letra aparece más de una vez, o `unicas` si todas son distintas.',
      starterCode: `${ENTRADA}const palabra: string = lineas[0];\n`,
      solution: `${ENTRADA}const palabra: string = lineas[0];\nconst letras = new Set<string>(palabra.split(''));\nconsole.log(letras.size === palabra.length ? 'unicas' : 'repetidas');\n`,
      difficulty: 2,
      testCases: [
        { input: 'casa', expectedOutput: 'repetidas', isHidden: false },
        { input: 'perro', expectedOutput: 'repetidas', isHidden: false },
        { input: 'mundo', expectedOutput: 'unicas', isHidden: true },
      ],
    },
  ],
};
