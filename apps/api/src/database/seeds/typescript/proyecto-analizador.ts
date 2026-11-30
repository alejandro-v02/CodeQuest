import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const proyectoAnalizador: SeedLesson = {
  title: 'Proyecto: analizador de texto',
  xpReward: 20,
  contentMarkdown: md`
# Proyecto: analizador de texto

Vas a construir un programa que lee un texto y responde preguntas sobre él: cuántas palabras tiene, cuáles se repiten y cuál es la más larga.

## Paso 1: limpiar el texto

Para comparar palabras conviene pasar todo a minúsculas y separar por espacios:

§§§typescript
function palabras(texto: string): string[] {
return texto
.toLowerCase()
.split(" ")
.filter((p: string) => p !== "");
}
§§§

§filter§ descarta las cadenas vacías que aparecen cuando hay varios espacios seguidos.

## Paso 2: contar con un Map

§§§typescript
function contar(lista: string[]): Map<string, number> {
const conteo = new Map<string, number>();
for (const p of lista) {
conteo.set(p, (conteo.get(p) ?? 0) + 1);
}
return conteo;
}
§§§

## Paso 3: describir el resultado con un tipo

§§§typescript
interface Resumen {
total: number;
distintas: number;
masLarga: string;
}
§§§

## Paso 4: la palabra más larga

§§§typescript
let masLarga: string = "";
for (const p of lista) {
if (p.length > masLarga.length) {
masLarga = p;
}
}
§§§

Con §>§ (y no §>=§), si hay empate gana la primera.

## Paso 5: la más frecuente

§§§typescript
let frecuente: string = "";
let maximo: number = 0;
conteo.forEach((veces: number, palabra: string) => {
if (veces > maximo) {
maximo = veces;
frecuente = palabra;
}
});
§§§

## Qué has practicado

Métodos de texto, arrays, §Map§, §Set§, interfaces y funciones pequeñas que se combinan.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué devuelve `palabras("Hola  hola")`?',
      difficulty: 2,
      payload: {
        code: 'function palabras(texto: string): string[] {\n  return texto.toLowerCase().split(" ").filter((p: string) => p !== "");\n}',
        options: [
          '["Hola", "hola"]',
          '["hola", "hola"]',
          '["hola", "", "hola"]',
          '["hola"]',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Cuántas palabras distintas hay?',
      difficulty: 1,
      payload: {
        code: 'const lista: string[] = ["sol", "mar", "sol"];\nconsole.log(new Set<string>(lista).size);',
        options: ['1', '2', '3', '0'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Pasa el texto a minúsculas y sepáralo en palabras.',
      difficulty: 2,
      payload: {
        template: 'const partes: string[] = texto.{{0}}().{{1}}(" ");',
        blanks: ['toLowerCase', 'split'],
      },
    },
    {
      type: 'bug',
      prompt: 'El conteo siempre queda en 1. ¿Qué línea tiene el error?',
      difficulty: 3,
      payload: {
        lines: [
          'const conteo = new Map<string, number>();',
          'for (const p of lista) {',
          '  conteo.set(p, 1);',
          '}',
        ],
        buggyLineIndex: 2,
        explanation:
          'Hay que sumar al valor anterior: conteo.set(p, (conteo.get(p) ?? 0) + 1);',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas que encuentran la palabra más larga.',
      difficulty: 3,
      payload: {
        blocks: [
          'let masLarga: string = "";',
          'for (const p of lista) {',
          '  if (p.length > masLarga.length) {',
          '    masLarga = p;',
          '  }',
          '}',
          'console.log(masLarga);',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un texto (una línea). Imprime el total de palabras y cuántas son distintas (sin distinguir mayúsculas), separados por espacio.',
      starterCode: `${ENTRADA}const lista: string[] = lineas[0].toLowerCase().split(' ').filter((p: string) => p !== '');\n`,
      solution: `${ENTRADA}const lista: string[] = lineas[0].toLowerCase().split(' ').filter((p: string) => p !== '');\nconsole.log(\`\${lista.length} \${new Set<string>(lista).size}\`);\n`,
      difficulty: 2,
      testCases: [
        { input: 'Sol mar sol', expectedOutput: '3 2', isHidden: false },
        { input: 'una', expectedOutput: '1 1', isHidden: false },
        { input: 'a A a b', expectedOutput: '4 2', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un texto. Imprime la palabra más larga; si hay empate, la primera.',
      starterCode: `${ENTRADA}const lista: string[] = lineas[0].split(' ').filter((p: string) => p !== '');\n`,
      solution: `${ENTRADA}const lista: string[] = lineas[0].split(' ').filter((p: string) => p !== '');\nlet masLarga: string = '';\nfor (const p of lista) {\n  if (p.length > masLarga.length) {\n    masLarga = p;\n  }\n}\nconsole.log(masLarga);\n`,
      difficulty: 2,
      testCases: [
        { input: 'el gato duerme', expectedOutput: 'duerme', isHidden: false },
        { input: 'sol mar', expectedOutput: 'sol', isHidden: false },
        { input: 'a bb ccc bb', expectedOutput: 'ccc', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un texto. Imprime la palabra más repetida (sin distinguir mayúsculas) y cuántas veces aparece, como `<palabra> <veces>`. Si hay empate, la que apareció primero.',
      starterCode: `${ENTRADA}const lista: string[] = lineas[0].toLowerCase().split(' ').filter((p: string) => p !== '');\nconst conteo = new Map<string, number>();\n`,
      solution: `${ENTRADA}const lista: string[] = lineas[0].toLowerCase().split(' ').filter((p: string) => p !== '');\nconst conteo = new Map<string, number>();\nfor (const p of lista) {\n  conteo.set(p, (conteo.get(p) ?? 0) + 1);\n}\nlet frecuente: string = '';\nlet maximo: number = 0;\nconteo.forEach((veces: number, palabra: string) => {\n  if (veces > maximo) {\n    maximo = veces;\n    frecuente = palabra;\n  }\n});\nconsole.log(\`\${frecuente} \${maximo}\`);\n`,
      difficulty: 3,
      testCases: [
        { input: 'sol mar Sol luna', expectedOutput: 'sol 2', isHidden: false },
        { input: 'a b', expectedOutput: 'a 1', isHidden: false },
        { input: 'x y y x y', expectedOutput: 'y 3', isHidden: true },
      ],
    },
  ],
};
