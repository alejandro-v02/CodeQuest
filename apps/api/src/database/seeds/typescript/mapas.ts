import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const mapas: SeedLesson = {
  title: 'Map',
  xpReward: 10,
  contentMarkdown: md`
# Map

Un **Map** guarda parejas **clave → valor**. Es como un diccionario: buscas por la clave y obtienes su valor.

## Crear y usar

§§§typescript
const edades = new Map<string, number>();

edades.set("Ana", 20);
edades.set("Luis", 31);

edades.get("Ana"); // 20
edades.get("Eva"); // undefined (no existe)
edades.has("Luis"); // true
edades.size; // 2
edades.delete("Ana"); // elimina la pareja
§§§

§Map<string, number>§ indica el tipo de la **clave** y el del **valor**. El compilador no deja guardar otra cosa:

§§§typescript
edades.set("Eva", "veinte"); // Error: string no es number
§§§

## Valores por defecto

Como §get§ puede devolver §undefined§, es habitual dar un valor inicial con §??§:

§§§typescript
const veces: number = contador.get(palabra) ?? 0;
contador.set(palabra, veces + 1);
§§§

Este patrón sirve para **contar**.

## Recorrer un Map

§§§typescript
edades.forEach((edad: number, nombre: string) => {
console.log(\`\${nombre}: \${edad}\`);
});

for (const [nombre, edad] of Array.from(edades.entries())) {
console.log(nombre, edad);
}
§§§

En este entorno no se puede hacer §for...of§ directamente sobre el Map: usa §forEach§ o conviértelo con §Array.from(...)§. El orden de recorrido es el de **inserción**.

## Crear con datos

§§§typescript
const precios = new Map<string, number>([
["lapiz", 500],
["cuaderno", 2500],
]);
§§§

## Map u objeto

Usa §Map§ cuando las claves se agregan y eliminan durante el programa. Usa un objeto con una interfaz cuando las propiedades son fijas y conocidas.

## Recuerda

- §set§ guarda (y reemplaza si la clave ya existe).
- §get§ puede devolver §undefined§.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'const m = new Map<string, number>();\nm.set("a", 1);\nm.set("a", 5);\nconsole.log(m.get("a"), m.size);',
        options: ['1 2', '5 1', '5 2', '1 1'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué devuelve `m.get("z")` si la clave no existe?',
      difficulty: 1,
      payload: {
        code: 'const m = new Map<string, number>();\nconsole.log(m.get("z"));',
        options: ['0', 'null', 'undefined', 'Lanza un error'],
        correctIndex: 2,
      },
    },
    {
      type: 'fill',
      prompt: 'Cuenta una aparición usando 0 como valor inicial.',
      difficulty: 2,
      payload: {
        template:
          'const veces: number = conteo.get(palabra) {{0}} 0;\nconteo.{{1}}(palabra, veces + 1);',
        blanks: ['??', 'set'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error de tipos. ¿Qué línea lo causa?',
      difficulty: 2,
      payload: {
        lines: [
          'const stock = new Map<string, number>();',
          'stock.set("lapiz", 10);',
          'stock.set("regla", "cinco");',
          'console.log(stock.size);',
        ],
        buggyLineIndex: 2,
        explanation: 'El valor debe ser un number; "cinco" es un string.',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que crean un Map, guardan un dato y lo muestran.',
      difficulty: 1,
      payload: {
        blocks: [
          'const m = new Map<string, number>();',
          'm.set("Ana", 20);',
          'console.log(m.get("Ana"));',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'La línea 1 tiene palabras separadas por espacio. Imprime, por cada palabra distinta y en orden de aparición, `<palabra>: <veces>`.',
      starterCode: `${ENTRADA}const palabras: string[] = lineas[0].split(' ');\nconst conteo = new Map<string, number>();\n`,
      solution: `${ENTRADA}const palabras: string[] = lineas[0].split(' ');\nconst conteo = new Map<string, number>();\nfor (const palabra of palabras) {\n  conteo.set(palabra, (conteo.get(palabra) ?? 0) + 1);\n}\nconteo.forEach((veces: number, palabra: string) => {\n  console.log(\`\${palabra}: \${veces}\`);\n});\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'sol luna sol',
          expectedOutput: 'sol: 2\nluna: 1',
          isHidden: false,
        },
        { input: 'a', expectedOutput: 'a: 1', isHidden: false },
        { input: 'b a b a b', expectedOutput: 'b: 3\na: 2', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N; las N siguientes son `producto precio`. La última línea es un producto a consultar. Imprime su precio o `no existe`.',
      starterCode: `${ENTRADA}const n: number = Number(lineas[0]);\nconst precios = new Map<string, number>();\n`,
      solution: `${ENTRADA}const n: number = Number(lineas[0]);\nconst precios = new Map<string, number>();\nfor (let i: number = 1; i <= n; i++) {\n  const partes: string[] = lineas[i].split(' ');\n  precios.set(partes[0], Number(partes[1]));\n}\nconst buscado: string = lineas[n + 1];\nconsole.log(precios.has(buscado) ? precios.get(buscado) : 'no existe');\n`,
      difficulty: 2,
      testCases: [
        {
          input: '2\nlapiz 500\nregla 900\nregla',
          expectedOutput: '900',
          isHidden: false,
        },
        {
          input: '1\nlapiz 500\ngoma',
          expectedOutput: 'no existe',
          isHidden: false,
        },
        { input: '3\na 1\nb 2\nc 3\na', expectedOutput: '1', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `nombre puntos`; un mismo nombre puede repetirse. Imprime el total de puntos por nombre, en orden de aparición, como `<nombre> <total>`.',
      starterCode: `${ENTRADA}const totales = new Map<string, number>();\n`,
      solution: `${ENTRADA}const totales = new Map<string, number>();\nfor (const linea of lineas) {\n  const partes: string[] = linea.split(' ');\n  totales.set(partes[0], (totales.get(partes[0]) ?? 0) + Number(partes[1]));\n}\ntotales.forEach((total: number, nombre: string) => {\n  console.log(\`\${nombre} \${total}\`);\n});\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'Ana 5\nLuis 3\nAna 2',
          expectedOutput: 'Ana 7\nLuis 3',
          isHidden: false,
        },
        { input: 'Eva 10', expectedOutput: 'Eva 10', isHidden: false },
        {
          input: 'a 1\nb 1\na 1\nb 4',
          expectedOutput: 'a 2\nb 5',
          isHidden: true,
        },
      ],
    },
  ],
};
