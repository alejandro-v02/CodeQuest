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
};
