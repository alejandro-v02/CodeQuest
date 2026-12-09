import type { SeedExercise } from '../curriculum.data';
import { ENTRADA } from './common';

// Extra exercises appended (by lesson title) to the TypeScript "Fundamentos"
// lessons; appending keeps existing exercise ids stable.
export const typescriptExtraExercises: Record<string, SeedExercise[]> = {
  'Variables y tipos explícitos': [
    {
      type: 'quiz',
      prompt: '¿Qué hace el compilador con la última línea?',
      difficulty: 1,
      payload: {
        code: 'const edad: number = 20;\nedad = 21;',
        options: [
          'Cambia edad a 21',
          'Marca un error: no se puede reasignar una constante',
          'Convierte 21 en texto',
          'Ignora la línea',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt:
        'Declara `activo` como una variable que solo guarda verdadero o falso.',
      difficulty: 1,
      payload: {
        template: 'let activo{{0}} {{1}} = true;',
        blanks: [':', 'boolean'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee tres números (uno por línea) e imprime su suma y su promedio con 1 decimal, separados por un espacio.',
      starterCode: `${ENTRADA}const a: number = Number(lineas[0]);\nconst b: number = Number(lineas[1]);\nconst c: number = Number(lineas[2]);\n`,
      solution: `${ENTRADA}const a: number = Number(lineas[0]);\nconst b: number = Number(lineas[1]);\nconst c: number = Number(lineas[2]);\nconst suma: number = a + b + c;\nconsole.log(\`\${suma} \${(suma / 3).toFixed(1)}\`);\n`,
      difficulty: 2,
      testCases: [
        { input: '3\n4\n5', expectedOutput: '12 4.0', isHidden: false },
        { input: '1\n2\n2', expectedOutput: '5 1.7', isHidden: false },
        { input: '10\n10\n10', expectedOutput: '30 10.0', isHidden: true },
      ],
    },
  ],
  'Tipos básicos y anotaciones': [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const a: string = "5";\nconst b: number = 3;\nconsole.log(Number(a) + b);',
        options: ['"53"', '8', '53', 'NaN'],
        correctIndex: 1,
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador marca un error de tipos. ¿Qué línea lo causa?',
      difficulty: 2,
      payload: {
        lines: [
          'const precio: number = 100;',
          'const descuento: number = 0.2;',
          'const etiqueta: string = precio * (1 - descuento);',
          'console.log(etiqueta);',
        ],
        buggyLineIndex: 2,
        explanation:
          'El resultado de la cuenta es un number, no se puede guardar en una variable string.',
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un precio y un porcentaje de descuento. Imprime el precio final con 2 decimales.',
      starterCode: `${ENTRADA}const precio: number = Number(lineas[0]);\nconst porcentaje: number = Number(lineas[1]);\n`,
      solution: `${ENTRADA}const precio: number = Number(lineas[0]);\nconst porcentaje: number = Number(lineas[1]);\nconst final: number = precio * (1 - porcentaje / 100);\nconsole.log(final.toFixed(2));\n`,
      difficulty: 2,
      testCases: [
        { input: '100\n20', expectedOutput: '80.00', isHidden: false },
        { input: '59.9\n10', expectedOutput: '53.91', isHidden: false },
        { input: '10\n0', expectedOutput: '10.00', isHidden: true },
      ],
    },
  ],
  Condicionales: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const dia: number = 2;\nswitch (dia) {\n  case 1:\n    console.log("lunes");\n    break;\n  case 2:\n    console.log("martes");\n  case 3:\n    console.log("miércoles");\n    break;\n}',
        options: [
          'martes',
          'martes y miércoles',
          'miércoles',
          'No imprime nada',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt:
        'Usa el operador que toma `"invitado"` solo si `nombre` es `null` o `undefined`.',
      difficulty: 2,
      payload: {
        template: 'const visible: string = nombre {{0}} "invitado";',
        blanks: ['??'],
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas que clasifican la temperatura.',
      difficulty: 1,
      payload: {
        blocks: [
          'if (temperatura > 30) {',
          '  console.log("calor");',
          '} else if (temperatura > 15) {',
          '  console.log("templado");',
          '} else {',
          '  console.log("frío");',
          '}',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee tres números (uno por línea) e imprime el mayor. No uses `Math.max`.',
      starterCode: `${ENTRADA}const a: number = Number(lineas[0]);\nconst b: number = Number(lineas[1]);\nconst c: number = Number(lineas[2]);\n`,
      solution: `${ENTRADA}const a: number = Number(lineas[0]);\nconst b: number = Number(lineas[1]);\nconst c: number = Number(lineas[2]);\nlet mayor: number = a;\nif (b > mayor) {\n  mayor = b;\n}\nif (c > mayor) {\n  mayor = c;\n}\nconsole.log(mayor);\n`,
      difficulty: 2,
      testCases: [
        { input: '3\n9\n5', expectedOutput: '9', isHidden: false },
        { input: '7\n2\n1', expectedOutput: '7', isHidden: false },
        { input: '-4\n-9\n-1', expectedOutput: '-1', isHidden: true },
      ],
    },
  ],
  Bucles: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'for (let i = 1; i <= 5; i++) {\n  if (i === 3) {\n    continue;\n  }\n  if (i === 5) {\n    break;\n  }\n  console.log(i);\n}',
        options: ['1 2 4', '1 2 3 4', '1 2 4 5', '1 2'],
        correctIndex: 0,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa el bucle que recorre los valores de la lista.',
      difficulty: 1,
      payload: {
        template:
          'const frutas: string[] = ["pera", "uva"];\nfor (const fruta {{0}} frutas) {\n  console.log(fruta);\n}',
        blanks: ['of'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un número N e imprime su tabla de multiplicar del 1 al 5, una línea por resultado con la forma `N x i = resultado`.',
      starterCode: `${ENTRADA}const n: number = Number(lineas[0]);\n`,
      solution: `${ENTRADA}const n: number = Number(lineas[0]);\nfor (let i = 1; i <= 5; i++) {\n  console.log(\`\${n} x \${i} = \${n * i}\`);\n}\n`,
      difficulty: 2,
      testCases: [
        {
          input: '3',
          expectedOutput:
            '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15',
          isHidden: false,
        },
        {
          input: '10',
          expectedOutput:
            '10 x 1 = 10\n10 x 2 = 20\n10 x 3 = 30\n10 x 4 = 40\n10 x 5 = 50',
          isHidden: false,
        },
        {
          input: '0',
          expectedOutput:
            '0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0',
          isHidden: true,
        },
      ],
    },
  ],
  'Funciones tipadas': [
    {
      type: 'quiz',
      prompt: '¿Qué significa `void` en esta función?',
      difficulty: 1,
      payload: {
        code: 'function saludar(nombre: string): void {\n  console.log("Hola " + nombre);\n}',
        options: [
          'Que no recibe parámetros',
          'Que no devuelve ningún valor',
          'Que devuelve un texto vacío',
          'Que puede devolver cualquier cosa',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Haz que `titulo` valga `"Dr."` cuando no se pasa ese argumento.',
      difficulty: 2,
      payload: {
        template:
          'function nombrar(nombre: string, titulo: string {{0}} "Dr."): string {\n  {{1}} titulo + " " + nombre;\n}',
        blanks: ['=', 'return'],
      },
    },
    {
      type: 'code',
      prompt:
        'Escribe `maximo(numeros)`, que devuelve el mayor de una lista. Lee una línea con números separados por espacio e imprime el resultado.',
      starterCode: `${ENTRADA}function maximo(numeros: number[]): number {\n  // TODO\n}\n\nconsole.log(maximo(lineas[0].split(' ').map(Number)));\n`,
      solution: `${ENTRADA}function maximo(numeros: number[]): number {\n  let mayor: number = numeros[0];\n  for (const n of numeros) {\n    if (n > mayor) {\n      mayor = n;\n    }\n  }\n  return mayor;\n}\n\nconsole.log(maximo(lineas[0].split(' ').map(Number)));\n`,
      difficulty: 2,
      testCases: [
        { input: '4 9 2', expectedOutput: '9', isHidden: false },
        { input: '7', expectedOutput: '7', isHidden: false },
        { input: '-5 -2 -8', expectedOutput: '-2', isHidden: true },
      ],
    },
  ],
  'Interfaces y objetos': [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'interface Caja {\n  peso: number;\n}\nconst a: Caja = { peso: 2 };\nconst b: Caja = a;\nb.peso = 5;\nconsole.log(a.peso);',
        options: ['2', '5', 'undefined', 'Error de compilación'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Haz que la interfaz `Admin` incluya todo lo de `Usuario`.',
      difficulty: 2,
      payload: {
        template:
          'interface Usuario {\n  nombre: string;\n}\ninterface Admin {{0}} Usuario {\n  nivel: number;\n}',
        blanks: ['extends'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee dos líneas como `titulo paginas`. Crea dos objetos `Libro` e imprime el título del que tiene más páginas.',
      starterCode: `${ENTRADA}interface Libro {\n  titulo: string;\n  paginas: number;\n}\n\nfunction leerLibro(linea: string): Libro {\n  // TODO\n}\n`,
      solution: `${ENTRADA}interface Libro {\n  titulo: string;\n  paginas: number;\n}\n\nfunction leerLibro(linea: string): Libro {\n  const partes: string[] = linea.split(' ');\n  return { titulo: partes[0], paginas: Number(partes[1]) };\n}\n\nconst a: Libro = leerLibro(lineas[0]);\nconst b: Libro = leerLibro(lineas[1]);\nconsole.log(a.paginas >= b.paginas ? a.titulo : b.titulo);\n`,
      difficulty: 2,
      testCases: [
        {
          input: 'Rayuela 600\nPedroParamo 130',
          expectedOutput: 'Rayuela',
          isHidden: false,
        },
        {
          input: 'Aura 60\nIlona 120',
          expectedOutput: 'Ilona',
          isHidden: false,
        },
        { input: 'Uno 10\nDos 10', expectedOutput: 'Uno', isHidden: true },
      ],
    },
  ],
};
