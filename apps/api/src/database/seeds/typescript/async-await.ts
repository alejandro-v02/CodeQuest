import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const asyncAwait: SeedLesson = {
  title: 'Async y await',
  xpReward: 10,
  contentMarkdown: md`
# Async y await

§async§ y §await§ permiten escribir código asíncrono que se **lee de arriba abajo**, como si fuera normal.

## Funciones async

§§§typescript
async function saludar(): Promise<string> {
return "hola";
}
§§§

Una función §async§ **siempre devuelve una promesa**. Por eso su tipo de retorno es §Promise<...>§.

## await

Dentro de una función §async§, §await§ **espera** a que una promesa termine y entrega su valor:

§§§typescript
async function principal(): Promise<void> {
const texto: string = await saludar();
console.log(texto); // hola
}

principal();
§§§

§await§ solo se puede usar dentro de una función §async§.

## Errores con try / catch

Si la promesa se rechaza, §await§ lanza el error y puedes atraparlo:

§§§typescript
async function intentar(): Promise<void> {
try {
const r: number = await dividir(5, 0);
console.log(r);
} catch (e) {
console.log((e as Error).message);
}
}
§§§

## Esperar un tiempo

§§§typescript
function esperar(ms: number): Promise<void> {
return new Promise<void>((resolver) => setTimeout(() => resolver(), ms));
}
§§§

## En serie o en paralelo

§§§typescript
// En serie: la segunda empieza cuando termina la primera
const a: number = await pedir(1);
const b: number = await pedir(2);

// En paralelo: las dos empiezan a la vez
const [x, y] = await Promise.all([pedir(1), pedir(2)]);
§§§

Usa §Promise.all§ cuando una tarea no depende de la otra: tarda menos.

## Recuerda

- §async§ → la función devuelve una promesa.
- §await§ → espera y entrega el valor.
- Olvidar §await§ te deja con la **promesa**, no con el valor.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué tipo devuelve esta función?',
      difficulty: 1,
      payload: {
        code: 'async function edad() {\n  return 20;\n}',
        options: ['number', 'Promise<number>', 'void', 'string'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿En qué orden se imprimen los números?',
      difficulty: 3,
      payload: {
        code: 'async function f(): Promise<void> {\n  console.log(1);\n  await Promise.resolve();\n  console.log(3);\n}\nf();\nconsole.log(2);',
        options: ['1 3 2', '1 2 3', '2 1 3', '3 2 1'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa la función para esperar el resultado.',
      difficulty: 1,
      payload: {
        template:
          '{{0}} function principal(): Promise<void> {\n  const n: number = {{1}} pedir();\n  console.log(n);\n}',
        blanks: ['async', 'await'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error de tipos. ¿Qué línea lo causa?',
      difficulty: 3,
      payload: {
        lines: [
          'async function pedir(): Promise<number> { return 1; }',
          'async function principal(): Promise<void> {',
          '  const n: number = pedir();',
          '  console.log(n);',
          '}',
        ],
        buggyLineIndex: 2,
        explanation:
          'Falta await: pedir() devuelve una Promise<number>, no un number.',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas de una función que atrapa el error de una promesa.',
      difficulty: 2,
      payload: {
        blocks: [
          'async function intentar(): Promise<void> {',
          '  try {',
          '    await fallar();',
          '  } catch (e) {',
          '    console.log("error");',
          '  }',
          '}',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un número. Dentro de `principal`, usa `await` para obtener su triple con `triple(n)` e imprímelo.',
      starterCode: `${ENTRADA}async function triple(n: number): Promise<number> {\n  return n * 3;\n}\n\nasync function principal(): Promise<void> {\n  const n: number = Number(lineas[0]);\n  // TODO\n}\n\nprincipal();\n`,
      solution: `${ENTRADA}async function triple(n: number): Promise<number> {\n  return n * 3;\n}\n\nasync function principal(): Promise<void> {\n  const n: number = Number(lineas[0]);\n  const r: number = await triple(n);\n  console.log(r);\n}\n\nprincipal();\n`,
      difficulty: 2,
      testCases: [
        { input: '4', expectedOutput: '12', isHidden: false },
        { input: '-2', expectedOutput: '-6', isHidden: false },
        { input: '0', expectedOutput: '0', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es un número. `validar` rechaza los negativos (mensaje `invalido: <n>`). Procésalos **en orden** con `await` e imprime `ok: <n>` o el mensaje del error.',
      starterCode: `${ENTRADA}async function validar(n: number): Promise<number> {\n  if (n < 0) {\n    throw new Error(\`invalido: \${n}\`);\n  }\n  return n;\n}\n\nasync function principal(): Promise<void> {\n  for (const linea of lineas) {\n    // TODO\n  }\n}\n\nprincipal();\n`,
      solution: `${ENTRADA}async function validar(n: number): Promise<number> {\n  if (n < 0) {\n    throw new Error(\`invalido: \${n}\`);\n  }\n  return n;\n}\n\nasync function principal(): Promise<void> {\n  for (const linea of lineas) {\n    try {\n      const n: number = await validar(Number(linea));\n      console.log(\`ok: \${n}\`);\n    } catch (e) {\n      console.log((e as Error).message);\n    }\n  }\n}\n\nprincipal();\n`,
      difficulty: 3,
      testCases: [
        {
          input: '3\n-1\n5',
          expectedOutput: 'ok: 3\ninvalido: -1\nok: 5',
          isHidden: false,
        },
        { input: '0', expectedOutput: 'ok: 0', isHidden: false },
        {
          input: '-4\n-5',
          expectedOutput: 'invalido: -4\ninvalido: -5',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `nombre milisegundos`. Lanza todas las tareas **en paralelo** con `Promise.all` y, cuando terminen, imprime los nombres en el orden de entrada, separados por espacio.',
      starterCode: `${ENTRADA}function tarea(nombre: string, ms: number): Promise<string> {\n  return new Promise<string>((resolver) => setTimeout(() => resolver(nombre), ms));\n}\n\nasync function principal(): Promise<void> {\n  // TODO\n}\n\nprincipal();\n`,
      solution: `${ENTRADA}function tarea(nombre: string, ms: number): Promise<string> {\n  return new Promise<string>((resolver) => setTimeout(() => resolver(nombre), ms));\n}\n\nasync function principal(): Promise<void> {\n  const tareas: Promise<string>[] = lineas.map((linea: string) => {\n    const partes: string[] = linea.split(' ');\n    return tarea(partes[0], Number(partes[1]));\n  });\n  const nombres: string[] = await Promise.all(tareas);\n  console.log(nombres.join(' '));\n}\n\nprincipal();\n`,
      difficulty: 3,
      testCases: [
        { input: 'a 30\nb 10', expectedOutput: 'a b', isHidden: false },
        { input: 'uno 5', expectedOutput: 'uno', isHidden: false },
        { input: 'x 40\ny 20\nz 1', expectedOutput: 'x y z', isHidden: true },
      ],
    },
  ],
};
