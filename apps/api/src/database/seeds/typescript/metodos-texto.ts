import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const metodosTexto: SeedLesson = {
  title: 'Métodos de texto',
  xpReward: 10,
  contentMarkdown: md`
# Métodos de texto

Las cadenas traen muchos **métodos** para buscar, cortar y transformar texto. Ninguno modifica el original: todos devuelven un valor nuevo.

## Mayúsculas, minúsculas y espacios

§§§typescript
const s: string = " Hola Mundo ";
s.trim(); // "Hola Mundo" (quita espacios de los extremos)
s.trim().toUpperCase(); // "HOLA MUNDO"
s.trim().toLowerCase(); // "hola mundo"
§§§

Los métodos se pueden **encadenar**: cada uno trabaja sobre el resultado del anterior.

## Buscar

§§§typescript
const t: string = "programar";
t.includes("gram"); // true
t.startsWith("pro"); // true
t.endsWith("ar"); // true
t.indexOf("r"); // 1 (primera posición)
t.indexOf("z"); // -1 (no está)
§§§

## Cortar

§§§typescript
t.slice(0, 3); // "pro" (desde 0 hasta antes de 3)
t.slice(3); // "gramar"
t.slice(-2); // "ar" (los dos últimos)
§§§

## Separar y unir

§§§typescript
const partes: string[] = "a,b,c".split(","); // ["a", "b", "c"]
partes.join(" - "); // "a - b - c"
"hola mundo".split(" "); // ["hola", "mundo"]
§§§

## Reemplazar

§§§typescript
"la la".replace("la", "si"); // "si la" (solo la primera)
"la la".split("la").join("si"); // "si si" (todas)
§§§

§replace§ con un texto cambia **solo la primera** aparición. Para cambiarlas todas, separa y vuelve a unir.

## Rellenar y repetir

§§§typescript
"7".padStart(3, "0"); // "007"
"ab".padEnd(4, "."); // "ab.."
"-".repeat(10); // "----------"
§§§

## Recuerda

- Guarda el resultado: §s.toUpperCase();§ por sí solo no cambia §s§.
- §indexOf§ devuelve §-1§ cuando no encuentra nada.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'const s: string = "hola";\ns.toUpperCase();\nconsole.log(s);',
        options: ['HOLA', 'hola', 'Hola', 'Error'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'console.log("la la la".replace("la", "si"));',
        options: ['si si si', 'si la la', 'la la si', 'si'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const t: string = "programar";\nconsole.log(t.slice(0, 3), t.indexOf("z"));',
        options: ['pro -1', 'pro 0', 'prog -1', 'pr -1'],
        correctIndex: 0,
      },
    },
    {
      type: 'fill',
      prompt: 'Rellena el número con ceros a la izquierda hasta 4 caracteres.',
      difficulty: 2,
      payload: {
        template: 'const codigo: string = "7".{{0}}(4, "0");',
        blanks: ['padStart'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El programa debería imprimir el texto sin espacios y no lo hace. ¿Qué línea tiene el error?',
      difficulty: 2,
      payload: {
        lines: [
          'let nombre: string = "  Ana  ";',
          'nombre.trim();',
          'console.log(`[${nombre}]`);',
        ],
        buggyLineIndex: 1,
        explanation:
          'trim() devuelve una cadena nueva: hay que guardarla, nombre = nombre.trim();',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que separan una frase en palabras y las unen con guiones.',
      difficulty: 2,
      payload: {
        blocks: [
          'const frase: string = "uno dos tres";',
          'const palabras: string[] = frase.split(" ");',
          'const unida: string = palabras.join("-");',
          'console.log(unida);',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee una frase e imprime cuántas palabras tiene (separadas por un espacio).',
      starterCode: `${ENTRADA}const frase: string = lineas[0];\n`,
      solution: `${ENTRADA}const frase: string = lineas[0];\nconst palabras: string[] = frase.split(' ').filter((p: string) => p !== '');\nconsole.log(palabras.length);\n`,
      difficulty: 2,
      testCases: [
        { input: 'hola mundo cruel', expectedOutput: '3', isHidden: false },
        { input: 'una', expectedOutput: '1', isHidden: false },
        { input: 'a  b   c', expectedOutput: '3', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una frase e imprime cada palabra con la primera letra en mayúscula (el resto en minúscula).',
      starterCode: `${ENTRADA}const frase: string = lineas[0];\n`,
      solution: `${ENTRADA}const frase: string = lineas[0];\nconst resultado: string = frase\n  .split(' ')\n  .map((p: string) => p.slice(0, 1).toUpperCase() + p.slice(1).toLowerCase())\n  .join(' ');\nconsole.log(resultado);\n`,
      difficulty: 3,
      testCases: [
        { input: 'hola mundo', expectedOutput: 'Hola Mundo', isHidden: false },
        { input: 'ANA MARIA', expectedOutput: 'Ana Maria', isHidden: false },
        {
          input: 'typeScript es genial',
          expectedOutput: 'Typescript Es Genial',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una frase (línea 1) y una palabra prohibida (línea 2). Imprime la frase reemplazando **todas** las apariciones por `***`.',
      starterCode: `${ENTRADA}const frase: string = lineas[0];\nconst prohibida: string = lineas[1];\n`,
      solution: `${ENTRADA}const frase: string = lineas[0];\nconst prohibida: string = lineas[1];\nconsole.log(frase.split(prohibida).join('***'));\n`,
      difficulty: 2,
      testCases: [
        {
          input: 'el feo gato feo\nfeo',
          expectedOutput: 'el *** gato ***',
          isHidden: false,
        },
        {
          input: 'todo bien\nmal',
          expectedOutput: 'todo bien',
          isHidden: false,
        },
        {
          input: 'ab ab ab\nab',
          expectedOutput: '*** *** ***',
          isHidden: true,
        },
      ],
    },
  ],
};
