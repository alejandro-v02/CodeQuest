import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { ENTRADA } from './common';

export const promesas: SeedLesson = {
  title: 'Promesas',
  xpReward: 10,
  contentMarkdown: md`
# Promesas

Algunas tareas tardan: pedir datos a un servidor, leer un archivo, esperar un tiempo. Una **promesa** representa un resultado que **todavía no está**, pero llegará.

## Estados de una promesa

- **pendiente:** aún no hay resultado.
- **cumplida:** terminó bien y tiene un valor.
- **rechazada:** falló y tiene un error.

## Crear una promesa

§§§typescript
function doblar(n: number): Promise<number> {
return new Promise<number>((resolver, rechazar) => {
if (n < 0) {
rechazar(new Error("número negativo"));
} else {
resolver(n * 2);
}
});
}
§§§

§Promise<number>§ significa "una promesa que entregará un número". El compilador sabe qué tipo recibirás.

## Usar el resultado

§§§typescript
doblar(5)
.then((valor: number) => console.log(valor)) // 10
.catch((error: Error) => console.log(error.message))
.finally(() => console.log("fin"));
§§§

- §then§ se ejecuta si se cumple.
- §catch§ se ejecuta si se rechaza.
- §finally§ se ejecuta siempre.

## El orden importa

El código después de una promesa **no espera**:

§§§typescript
console.log("A");
doblar(1).then(() => console.log("C"));
console.log("B");
// Imprime A, B, C
§§§

## Encadenar

Lo que devuelve un §then§ llega al siguiente:

§§§typescript
doblar(2)
.then((v: number) => v + 1)
.then((v: number) => console.log(v)); // 5
§§§

## Varias a la vez

§Promise.all§ espera a **todas** y entrega un array con los resultados en el mismo orden:

§§§typescript
Promise.all([doblar(1), doblar(2)]).then((valores: number[]) => {
console.log(valores.join(" ")); // 2 4
});
§§§

Si una falla, §Promise.all§ falla.

## Resolver al instante

§Promise.resolve(valor)§ crea una promesa ya cumplida y §Promise.reject(error)§ una ya rechazada.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿En qué orden se imprimen las letras?',
      difficulty: 2,
      payload: {
        code: 'console.log("A");\nPromise.resolve(1).then(() => console.log("C"));\nconsole.log("B");',
        options: ['A C B', 'A B C', 'C A B', 'B A C'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'Promise.resolve(2)\n  .then((v: number) => v * 3)\n  .then((v: number) => console.log(v + 1));',
        options: ['6', '7', '9', '3'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué significa `Promise<string>`?',
      difficulty: 1,
      payload: {
        code: 'function pedirNombre(): Promise<string> {\n  return Promise.resolve("Ana");\n}',
        options: [
          'Un texto disponible de inmediato',
          'Una promesa que entregará un texto',
          'Una lista de textos',
          'Un texto opcional',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa el manejo del resultado y del error.',
      difficulty: 2,
      payload: {
        template:
          'pedir()\n  .{{0}}((v: number) => console.log(v))\n  .{{1}}((e: Error) => console.log(e.message));',
        blanks: ['then', 'catch'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error de tipos. ¿Qué línea lo causa?',
      difficulty: 3,
      payload: {
        lines: [
          'function numero(): Promise<number> {',
          '  return new Promise<number>((resolver) => {',
          '    resolver("diez");',
          '  });',
          '}',
        ],
        buggyLineIndex: 2,
        explanation:
          'La promesa promete un number, pero se resuelve con el texto "diez".',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que crean una promesa cumplida y muestran su valor.',
      difficulty: 2,
      payload: {
        blocks: [
          'const p: Promise<number> = Promise.resolve(5);',
          'p.then((v: number) => {',
          '  console.log(v);',
          '});',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un número. Completa `doblar(n)` para que devuelva una promesa con el doble, e imprime el resultado con `then`.',
      starterCode: `${ENTRADA}function doblar(n: number): Promise<number> {\n  // TODO\n}\n\ndoblar(Number(lineas[0])).then((v: number) => console.log(v));\n`,
      solution: `${ENTRADA}function doblar(n: number): Promise<number> {\n  return Promise.resolve(n * 2);\n}\n\ndoblar(Number(lineas[0])).then((v: number) => console.log(v));\n`,
      difficulty: 2,
      testCases: [
        { input: '5', expectedOutput: '10', isHidden: false },
        { input: '-3', expectedOutput: '-6', isHidden: false },
        { input: '0', expectedOutput: '0', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee dos números. `dividir` devuelve una promesa que se **rechaza** si el divisor es 0 (mensaje `no se puede`). Imprime el cociente o el mensaje del error.',
      starterCode: `${ENTRADA}function dividir(a: number, b: number): Promise<number> {\n  // TODO\n}\n\ndividir(Number(lineas[0]), Number(lineas[1]))\n  .then((v: number) => console.log(v))\n  .catch((e: Error) => console.log(e.message));\n`,
      solution: `${ENTRADA}function dividir(a: number, b: number): Promise<number> {\n  if (b === 0) {\n    return Promise.reject(new Error('no se puede'));\n  }\n  return Promise.resolve(a / b);\n}\n\ndividir(Number(lineas[0]), Number(lineas[1]))\n  .then((v: number) => console.log(v))\n  .catch((e: Error) => console.log(e.message));\n`,
      difficulty: 3,
      testCases: [
        { input: '10\n4', expectedOutput: '2.5', isHidden: false },
        { input: '5\n0', expectedOutput: 'no se puede', isHidden: false },
        { input: '9\n3', expectedOutput: '3', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una línea de números. Convierte cada uno en una promesa con su cuadrado y usa `Promise.all` para imprimir la suma de los cuadrados.',
      starterCode: `${ENTRADA}const numeros: number[] = lineas[0].split(' ').map(Number);\nfunction cuadrado(n: number): Promise<number> {\n  return Promise.resolve(n * n);\n}\n\n// TODO\n`,
      solution: `${ENTRADA}const numeros: number[] = lineas[0].split(' ').map(Number);\nfunction cuadrado(n: number): Promise<number> {\n  return Promise.resolve(n * n);\n}\n\nPromise.all(numeros.map(cuadrado)).then((valores: number[]) => {\n  let suma: number = 0;\n  for (const v of valores) {\n    suma += v;\n  }\n  console.log(suma);\n});\n`,
      difficulty: 3,
      testCases: [
        { input: '1 2 3', expectedOutput: '14', isHidden: false },
        { input: '5', expectedOutput: '25', isHidden: false },
        { input: '2 2 2 2', expectedOutput: '16', isHidden: true },
      ],
    },
  ],
};
