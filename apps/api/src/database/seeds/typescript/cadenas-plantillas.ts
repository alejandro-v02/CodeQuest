import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const cadenasPlantillas: SeedLesson = {
  title: 'Cadenas y plantillas',
  xpReward: 10,
  contentMarkdown: md`
# Cadenas y plantillas

Un §string§ guarda texto. En TypeScript puedes escribirlo con comillas simples, dobles o **invertidas**; estas últimas crean una **plantilla**.

## Plantillas de texto

§§§typescript
const nombre: string = "Ana";
const edad: number = 20;

const mensaje: string = \`Hola, \${nombre}. Tienes \${edad} años.\`;
§§§

Dentro de §\${ }§ puede ir cualquier expresión, no solo una variable:

§§§typescript
const precio: number = 2500;
console.log(\`Total: \${(precio * 3).toFixed(2)}\`); // Total: 7500.00
console.log(\`\${edad >= 18 ? "adulto" : "menor"}\`);
§§§

## Texto de varias líneas

Una plantilla respeta los saltos de línea tal como los escribes:

§§§typescript
const tarjeta: string = \`Nombre: \${nombre}
Edad: \${edad}\`;
§§§

## Leer caracteres

§§§typescript
const palabra: string = "hola";
palabra.length; // 4
palabra[0]; // "h"
palabra[palabra.length - 1]; // "a"
§§§

Las cadenas son **inmutables**: §palabra[0] = "H"§ no compila. Para cambiar un texto se construye uno nuevo.

## Unir texto y números

§§§typescript
"Edad: " + 20; // "Edad: 20"
\`Edad: \${20}\`; // "Edad: 20" (más claro)
§§§

El operador §+§ con un texto **concatena**: §"5" + 1§ da §"51"§. Convierte con §Number()§ cuando quieras sumar.

## Recorrer una cadena

§§§typescript
for (const letra of "abc") {
console.log(letra);
}
§§§

## Recuerda

- Usa plantillas cuando mezcles texto y valores: se leen mejor.
- El primer carácter es el índice §0§.
- Una cadena no se modifica; se crea otra.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'const n: number = 4;\nconsole.log(`El doble es ${n * 2}`);',
        options: [
          'El doble es ${n * 2}',
          'El doble es 8',
          'El doble es 42',
          'El doble es n * 2',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const a: string = "5";\nconsole.log(a + 1);',
        options: ['6', '"6"', '51', 'Error de compilación'],
        correctIndex: 2,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa la plantilla para insertar la variable `ciudad`.',
      difficulty: 1,
      payload: {
        template: 'const texto: string = `Vivo en {{0}}ciudad{{1}}`;',
        blanks: ['${', '}'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error. ¿Qué línea lo causa?',
      difficulty: 2,
      payload: {
        lines: [
          'const palabra: string = "hola";',
          'console.log(palabra[0]);',
          'palabra[0] = "H";',
          'console.log(palabra);',
        ],
        buggyLineIndex: 2,
        explanation:
          'Las cadenas son inmutables: no se puede reasignar un carácter. Hay que crear una cadena nueva.',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que arman y muestran un mensaje con plantilla.',
      difficulty: 1,
      payload: {
        blocks: [
          'const nombre: string = "Ana";',
          'const mensaje: string = `Hola, ${nombre}`;',
          'console.log(mensaje);',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un nombre (línea 1) y una ciudad (línea 2). Imprime `<nombre> vive en <ciudad>` usando una plantilla.',
      starterCode: `${ENTRADA}const nombre: string = lineas[0];\nconst ciudad: string = lineas[1];\n`,
      solution: `${ENTRADA}const nombre: string = lineas[0];\nconst ciudad: string = lineas[1];\nconsole.log(\`\${nombre} vive en \${ciudad}\`);\n`,
      difficulty: 1,
      testCases: [
        {
          input: 'Ana\nCali',
          expectedOutput: 'Ana vive en Cali',
          isHidden: false,
        },
        {
          input: 'Luis\nPasto',
          expectedOutput: 'Luis vive en Pasto',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un producto, un precio y una cantidad (una por línea). Imprime `<cantidad> x <producto> = <total>` con el total a 2 decimales.',
      starterCode: `${ENTRADA}const producto: string = lineas[0];\nconst precio: number = Number(lineas[1]);\nconst cantidad: number = Number(lineas[2]);\n`,
      solution: `${ENTRADA}const producto: string = lineas[0];\nconst precio: number = Number(lineas[1]);\nconst cantidad: number = Number(lineas[2]);\nconsole.log(\`\${cantidad} x \${producto} = \${(precio * cantidad).toFixed(2)}\`);\n`,
      difficulty: 2,
      testCases: [
        {
          input: 'lapiz\n500\n3',
          expectedOutput: '3 x lapiz = 1500.00',
          isHidden: false,
        },
        {
          input: 'regla\n1.5\n4',
          expectedOutput: '4 x regla = 6.00',
          isHidden: false,
        },
        {
          input: 'goma\n250\n1',
          expectedOutput: '1 x goma = 250.00',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una palabra e imprime su primera letra, su última letra y su longitud, separadas por un guion (ejemplo: `h-a-4`).',
      starterCode: `${ENTRADA}const palabra: string = lineas[0];\n`,
      solution: `${ENTRADA}const palabra: string = lineas[0];\nconsole.log(\`\${palabra[0]}-\${palabra[palabra.length - 1]}-\${palabra.length}\`);\n`,
      difficulty: 2,
      testCases: [
        { input: 'hola', expectedOutput: 'h-a-4', isHidden: false },
        { input: 'typescript', expectedOutput: 't-t-10', isHidden: false },
        { input: 'x', expectedOutput: 'x-x-1', isHidden: true },
      ],
    },
  ],
};
