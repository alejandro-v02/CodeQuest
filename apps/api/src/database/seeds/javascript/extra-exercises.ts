import type { SeedExercise } from '../curriculum.data';
import { LINEAS } from './common';

// Extra exercises appended (by lesson title) to the original JavaScript
// "Fundamentos" lessons; appending keeps existing exercise ids stable.
export const javascriptExtraExercises: Record<string, SeedExercise[]> = {
  'Variables y asignación': [
    {
      type: 'quiz',
      prompt: '¿Cuál es el valor de `x` al final?',
      difficulty: 1,
      payload: {
        code: 'let x = 4;\nx = x + 3;\nx += 2;',
        options: ['4', '7', '9', '12'],
        correctIndex: 2,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué ocurre al ejecutar este código?',
      difficulty: 2,
      payload: {
        code: 'const a = 1;\na = 2;\nconsole.log(a);',
        options: [
          'Imprime 2',
          'Imprime 1',
          'Lanza TypeError: Assignment to constant variable',
          'Imprime undefined',
        ],
        correctIndex: 2,
      },
    },
    {
      type: 'fill',
      prompt: 'Declara una constante y muéstrala.',
      difficulty: 1,
      payload: {
        template: '{{0}} nombre = "Ana";\nconsole.log({{1}});',
        blanks: ['const', 'nombre'],
      },
    },
    {
      type: 'code',
      prompt: 'Lee dos números enteros (uno por línea) e imprime su suma.',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const a = parseInt(lineas[0], 10);\nconst b = parseInt(lineas[1], 10);\nconsole.log(a + b);\n',
      difficulty: 1,
      testCases: [
        { input: '2\n3', expectedOutput: '5', isHidden: false },
        { input: '10\n-4', expectedOutput: '6', isHidden: false },
        { input: '0\n0', expectedOutput: '0', isHidden: true },
      ],
    },
    {
      type: 'bug',
      prompt: 'Este programa debería intercambiar `a` y `b`. ¿Qué línea falla?',
      difficulty: 2,
      payload: {
        lines: [
          'let a = 1;',
          'let b = 2;',
          'a = b;',
          'b = a;',
          'console.log(a, b);',
        ],
        buggyLineIndex: 2,
        explanation:
          'Al hacer `a = b` se pierde el valor original de `a`; después `b = a` copia el mismo valor. Hace falta una variable temporal (o `[a, b] = [b, a]`).',
      },
    },
  ],
  'Tipos de datos básicos': [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'console.log(typeof "42");',
        options: ['number', 'string', 'text', 'undefined'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'console.log("5" + 2);',
        options: ['7', '52', 'NaN', 'Error'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Convierte el texto a número para poder sumarle 1.',
      difficulty: 1,
      payload: {
        template:
          'const texto = "41";\nconst numero = {{0}}(texto);\nconsole.log(numero + {{1}});',
        blanks: ['Number', '1'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee el radio de un círculo (número decimal) e imprime su área (`3.14159 * radio * radio`) con exactamente 2 decimales, usando `toFixed(2)`.',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const radio = parseFloat(lineas[0]);\nconsole.log((3.14159 * radio * radio).toFixed(2));\n',
      difficulty: 2,
      testCases: [
        { input: '1', expectedOutput: '3.14', isHidden: false },
        { input: '2', expectedOutput: '12.57', isHidden: false },
        { input: '0.5', expectedOutput: '0.79', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un nombre y una edad (una por línea) e imprime: `Nombre tiene N años` usando una plantilla con backticks.',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const nombre = lineas[0];\nconst edad = parseInt(lineas[1], 10);\nconsole.log(`${nombre} tiene ${edad} años`);\n',
      difficulty: 2,
      testCases: [
        {
          input: 'Luis\n30',
          expectedOutput: 'Luis tiene 30 años',
          isHidden: false,
        },
        {
          input: 'Eva\n8',
          expectedOutput: 'Eva tiene 8 años',
          isHidden: false,
        },
        {
          input: 'Sofía\n101',
          expectedOutput: 'Sofía tiene 101 años',
          isHidden: true,
        },
      ],
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'console.log(typeof "5", typeof 5, typeof true);',
        options: [
          'string number boolean',
          'number number boolean',
          'string string boolean',
          'string number string',
        ],
        correctIndex: 0,
      },
    },
    {
      type: 'fill',
      prompt:
        'Convierte el texto con la función `Number` para que la suma dé 20.',
      difficulty: 1,
      payload: {
        template: 'const texto = "12";\nconsole.log({{0}}(texto) + 8);',
        blanks: ['Number'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee dos números enteros (uno por línea). Imprime el cociente entero y el resto de dividir el primero entre el segundo, separados por un espacio.',
      starterCode: `${LINEAS}const a = Number(lineas[0]);\nconst b = Number(lineas[1]);\n`,
      solution:
        LINEAS +
        'const a = Number(lineas[0]);\nconst b = Number(lineas[1]);\nconsole.log(Math.trunc(a / b), a % b);\n',
      difficulty: 2,
      testCases: [
        { input: '17\n5', expectedOutput: '3 2', isHidden: false },
        { input: '10\n2', expectedOutput: '5 0', isHidden: false },
        { input: '7\n10', expectedOutput: '0 7', isHidden: true },
      ],
    },
  ],
  Condicionales: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const nota = 65;\nif (nota >= 90) {\n  console.log("A");\n} else if (nota >= 60) {\n  console.log("B");\n} else {\n  console.log("C");\n}',
        options: ['A', 'B', 'C', 'No imprime nada'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'console.log(0 || "hola");',
        options: ['0', 'hola', 'true', 'false'],
        correctIndex: 1,
      },
    },
    {
      type: 'code',
      prompt:
        'Lee una nota (entero 0-100). Imprime "aprobado" si es 60 o más, de lo contrario "reprobado".',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const nota = parseInt(lineas[0], 10);\nif (nota >= 60) {\n  console.log("aprobado");\n} else {\n  console.log("reprobado");\n}\n',
      difficulty: 1,
      testCases: [
        { input: '75', expectedOutput: 'aprobado', isHidden: false },
        { input: '59', expectedOutput: 'reprobado', isHidden: false },
        { input: '60', expectedOutput: 'aprobado', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee tres números enteros (uno por línea) e imprime el mayor, sin usar `Math.max`.',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const [a, b, c] = lineas.map(Number);\nlet mayor = a;\nif (b > mayor) {\n  mayor = b;\n}\nif (c > mayor) {\n  mayor = c;\n}\nconsole.log(mayor);\n',
      difficulty: 3,
      testCases: [
        { input: '1\n5\n3', expectedOutput: '5', isHidden: false },
        { input: '9\n2\n4', expectedOutput: '9', isHidden: false },
        { input: '-3\n-8\n-1', expectedOutput: '-1', isHidden: true },
        { input: '7\n7\n7', expectedOutput: '7', isHidden: true },
      ],
    },
    {
      type: 'bug',
      prompt:
        'Este código debería imprimir "mayor" solo si la edad es exactamente 18, pero lo hace siempre. ¿Qué línea tiene el error?',
      difficulty: 2,
      payload: {
        lines: [
          'let edad = 10;',
          'if (edad = 18) {',
          '  console.log("mayor");',
          '}',
        ],
        buggyLineIndex: 1,
        explanation:
          'Un solo `=` asigna 18 a `edad` (y el resultado, 18, es "truthy"). Para comparar hay que usar `===`.',
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const n = 0;\nif (n) {\n  console.log("verdadero");\n} else {\n  console.log("falso");\n}',
        options: ['verdadero', 'falso', 'Error', 'undefined'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa el operador ternario.',
      difficulty: 2,
      payload: {
        template:
          'const edad = 20;\nconsole.log(edad >= 18 {{0}} "adulto" {{1}} "menor");',
        blanks: ['?', ':'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un año e imprime `bisiesto` si lo es (divisible entre 4 y no entre 100, o divisible entre 400); si no, imprime `no bisiesto`.',
      starterCode: `${LINEAS}const anio = Number(lineas[0]);\n`,
      solution:
        LINEAS +
        'const anio = Number(lineas[0]);\nif ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0) {\n  console.log("bisiesto");\n} else {\n  console.log("no bisiesto");\n}\n',
      difficulty: 3,
      testCases: [
        { input: '2024', expectedOutput: 'bisiesto', isHidden: false },
        { input: '1900', expectedOutput: 'no bisiesto', isHidden: false },
        { input: '2000', expectedOutput: 'bisiesto', isHidden: true },
      ],
    },
  ],
  Bucles: [
    {
      type: 'code',
      prompt:
        'Lee un entero `n` e imprime los números del 1 al `n`, uno por línea.',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const n = parseInt(lineas[0], 10);\nfor (let i = 1; i <= n; i++) {\n  console.log(i);\n}\n',
      difficulty: 1,
      testCases: [
        { input: '3', expectedOutput: '1\n2\n3', isHidden: false },
        { input: '1', expectedOutput: '1', isHidden: false },
        { input: '5', expectedOutput: '1\n2\n3\n4\n5', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un entero `n` e imprime la suma de los números del 1 al `n`.',
      starterCode: LINEAS,
      solution:
        LINEAS +
        'const n = parseInt(lineas[0], 10);\nlet total = 0;\nfor (let i = 1; i <= n; i++) {\n  total += i;\n}\nconsole.log(total);\n',
      difficulty: 2,
      testCases: [
        { input: '4', expectedOutput: '10', isHidden: false },
        { input: '10', expectedOutput: '55', isHidden: false },
        { input: '1', expectedOutput: '1', isHidden: true },
      ],
    },
    {
      type: 'quiz',
      prompt: '¿Cuántas veces se imprime "hola"?',
      difficulty: 1,
      payload: {
        code: 'for (let i = 2; i < 6; i++) {\n  console.log("hola");\n}',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
      },
    },
    {
      type: 'fill',
      prompt: 'Recorre del 0 al 4 y salta los números impares.',
      difficulty: 2,
      payload: {
        template:
          'for (let n = 0; n < {{0}}; n++) {\n  if (n % 2 === 1) {\n    {{1}};\n  }\n  console.log(n);\n}',
        blanks: ['5', 'continue'],
      },
    },
    {
      type: 'bug',
      prompt:
        'Este bucle debería terminar, pero se queda corriendo para siempre. ¿Qué línea falla?',
      difficulty: 2,
      payload: {
        lines: [
          'let contador = 0;',
          'while (contador < 5) {',
          '  console.log(contador);',
          '}',
        ],
        buggyLineIndex: 2,
        explanation:
          'Falta incrementar `contador` dentro del bucle (`contador++`); sin eso la condición siempre es verdadera y el bucle es infinito.',
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total += i * i;\n}\nconsole.log(total);',
        options: ['10', '30', '16', '20'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa el bucle que resta 3 mientras `i` sea mayor que 0.',
      difficulty: 1,
      payload: {
        template: 'let i = 10;\n{{0}} (i > 0) {\n  i -= 3;\n}\nconsole.log(i);',
        blanks: ['while'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un entero `n` e imprime sus `n` primeros múltiplos de 3 en una línea, separados por espacio.',
      starterCode: `${LINEAS}const n = Number(lineas[0]);\n`,
      solution:
        LINEAS +
        'const n = Number(lineas[0]);\nconst multiplos = [];\nfor (let i = 1; i <= n; i++) {\n  multiplos.push(i * 3);\n}\nconsole.log(multiplos.join(" "));\n',
      difficulty: 2,
      testCases: [
        { input: '4', expectedOutput: '3 6 9 12', isHidden: false },
        { input: '1', expectedOutput: '3', isHidden: false },
        { input: '6', expectedOutput: '3 6 9 12 15 18', isHidden: true },
      ],
    },
  ],
  Funciones: [
    {
      type: 'code',
      prompt:
        'Define `cuadrado(n)` que devuelva `n * n`. Lee un entero, llama a la función e imprime el resultado.',
      starterCode:
        "function cuadrado(n) {\n  // Escribe tu código aquí\n}\n\nconst n = parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10);\nconsole.log(cuadrado(n));\n",
      solution:
        "function cuadrado(n) {\n  return n * n;\n}\n\nconst n = parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10);\nconsole.log(cuadrado(n));\n",
      difficulty: 1,
      testCases: [
        { input: '4', expectedOutput: '16', isHidden: false },
        { input: '-3', expectedOutput: '9', isHidden: false },
        { input: '0', expectedOutput: '0', isHidden: true },
      ],
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'function saludar(nombre, idioma = "es") {\n  if (idioma === "es") {\n    return "Hola " + nombre;\n  }\n  return "Hello " + nombre;\n}\n\nconsole.log(saludar("Ana", "en"));',
        options: ['Hola Ana', 'Hello Ana', 'Ana', 'undefined'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'const doble = (n) => n * 2;\nconsole.log(doble(4));',
        options: ['4', '8', 'n * 2', 'undefined'],
        correctIndex: 1,
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas para definir y usar una función que suma dos números.',
      difficulty: 1,
      payload: {
        blocks: [
          'function sumar(a, b) {',
          '  return a + b;',
          '}',
          'const resultado = sumar(2, 3);',
          'console.log(resultado);',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Define `promedio(a, b, c)` que devuelva el promedio de tres números. Lee tres enteros (uno por línea) e imprime el promedio con 2 decimales usando `toFixed(2)`.',
      starterCode:
        "function promedio(a, b, c) {\n  // Escribe tu código aquí\n}\n\nconst [a, b, c] = require('fs').readFileSync(0, 'utf8').trim().split('\\n').map(Number);\nconsole.log(promedio(a, b, c).toFixed(2));\n",
      solution:
        "function promedio(a, b, c) {\n  return (a + b + c) / 3;\n}\n\nconst [a, b, c] = require('fs').readFileSync(0, 'utf8').trim().split('\\n').map(Number);\nconsole.log(promedio(a, b, c).toFixed(2));\n",
      difficulty: 2,
      testCases: [
        { input: '3\n4\n5', expectedOutput: '4.00', isHidden: false },
        { input: '1\n2\n2', expectedOutput: '1.67', isHidden: false },
        { input: '10\n10\n10', expectedOutput: '10.00', isHidden: true },
      ],
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'function saludar(nombre = "mundo") {\n  return "Hola " + nombre;\n}\nconsole.log(saludar());\nconsole.log(saludar("Ana"));',
        options: [
          'Hola mundo y Hola Ana',
          'Hola undefined y Hola Ana',
          'Hola Ana y Hola Ana',
          'Un error: falta un argumento',
        ],
        correctIndex: 0,
      },
    },
    {
      type: 'fill',
      prompt: 'Completa la función flecha que triplica un número.',
      difficulty: 1,
      payload: {
        template:
          'const triple = ({{0}}) {{1}} n * 3;\nconsole.log(triple(4));',
        blanks: ['n', '=>'],
      },
    },
    {
      type: 'code',
      prompt:
        'Define `esPrimo(n)`. Lee un entero e imprime `primo` o `no primo` (el 1 no es primo).',
      starterCode: `${LINEAS}function esPrimo(n) {\n  // TODO\n}\n\nconsole.log(esPrimo(Number(lineas[0])) ? "primo" : "no primo");\n`,
      solution:
        LINEAS +
        'function esPrimo(n) {\n  if (n < 2) {\n    return false;\n  }\n  for (let i = 2; i * i <= n; i++) {\n    if (n % i === 0) {\n      return false;\n    }\n  }\n  return true;\n}\n\nconsole.log(esPrimo(Number(lineas[0])) ? "primo" : "no primo");\n',
      difficulty: 3,
      testCases: [
        { input: '7', expectedOutput: 'primo', isHidden: false },
        { input: '9', expectedOutput: 'no primo', isHidden: false },
        { input: '1', expectedOutput: 'no primo', isHidden: true },
      ],
    },
  ],
  Arrays: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const frutas = ["manzana", "pera", "uva"];\nconsole.log(frutas[-1]);',
        options: ['uva', 'manzana', 'undefined', 'Error'],
        correctIndex: 2,
      },
    },
    {
      type: 'fill',
      prompt: 'Agrega un elemento al final del array y muestra cuántos hay.',
      difficulty: 1,
      payload: {
        template:
          'const numeros = [1, 2, 3];\nnumeros.{{0}}(4);\nconsole.log(numeros.{{1}});',
        blanks: ['push', 'length'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee una línea con números enteros separados por espacios e imprime su suma.',
      starterCode:
        "const numeros = require('fs').readFileSync(0, 'utf8').trim().split(' ').map(Number);\n",
      solution:
        "const numeros = require('fs').readFileSync(0, 'utf8').trim().split(' ').map(Number);\nconsole.log(numeros.reduce((suma, n) => suma + n, 0));\n",
      difficulty: 2,
      testCases: [
        { input: '1 2 3 4', expectedOutput: '10', isHidden: false },
        { input: '10', expectedOutput: '10', isHidden: false },
        { input: '-5 5 7', expectedOutput: '7', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una línea de enteros separados por espacios e imprime solo los pares, separados por espacios. Si no hay ninguno, imprime `ninguno`.',
      starterCode:
        "const numeros = require('fs').readFileSync(0, 'utf8').trim().split(' ').map(Number);\n",
      solution:
        "const numeros = require('fs').readFileSync(0, 'utf8').trim().split(' ').map(Number);\nconst pares = numeros.filter((n) => n % 2 === 0);\nconsole.log(pares.length > 0 ? pares.join(' ') : 'ninguno');\n",
      difficulty: 3,
      testCases: [
        { input: '1 2 3 4 5 6', expectedOutput: '2 4 6', isHidden: false },
        { input: '7 9', expectedOutput: 'ninguno', isHidden: false },
        { input: '8', expectedOutput: '8', isHidden: true },
      ],
    },
    {
      type: 'bug',
      prompt:
        'El array tiene 3 elementos, pero el código falla al ejecutarse. ¿Qué línea tiene el error?',
      difficulty: 2,
      payload: {
        lines: [
          'const colores = ["rojo", "verde", "azul"];',
          'console.log(colores[0].toUpperCase());',
          'console.log(colores[3].toUpperCase());',
        ],
        buggyLineIndex: 2,
        explanation:
          'Los índices válidos van de 0 a 2. `colores[3]` es `undefined` y llamar `.toUpperCase()` sobre `undefined` lanza TypeError; el último elemento es `colores[colores.length - 1]`.',
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const a = [3, 1, 2];\na.push(4);\na.pop();\na.shift();\nconsole.log(a.join("-"));',
        options: ['3-1-2', '1-2', '1-2-4', '2-4'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Duplica cada número con `map` y muestra cuántos hay.',
      difficulty: 1,
      payload: {
        template:
          'const nums = [1, 2, 3, 4];\nconst dobles = nums.{{0}}((n) => n * 2);\nconsole.log(dobles.{{1}});',
        blanks: ['map', 'length'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee una línea de enteros separados por espacios e imprime el mayor y el menor, separados por un espacio.',
      starterCode: `${LINEAS}const nums = lineas[0].split(' ').map(Number);\n`,
      solution:
        LINEAS +
        'const nums = lineas[0].split(" ").map(Number);\nconsole.log(Math.max(...nums), Math.min(...nums));\n',
      difficulty: 2,
      testCases: [
        { input: '4 9 2', expectedOutput: '9 2', isHidden: false },
        { input: '7', expectedOutput: '7 7', isHidden: false },
        { input: '-5 -2 -8', expectedOutput: '-2 -8', isHidden: true },
      ],
    },
  ],
  Objetos: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'const precios = { pan: 800, leche: 2500 };\nconsole.log(precios.leche);',
        options: ['800', '2500', 'leche', 'undefined'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt:
        'Muestra un valor por defecto si la propiedad no existe (operador de coalescencia nula).',
      difficulty: 2,
      payload: {
        template:
          'const contacto = { nombre: "Ana" };\nconsole.log(contacto.telefono {{0}} "N/A");',
        blanks: ['??'],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee una palabra y cuenta cuántas veces aparece cada letra. Imprime una línea `letra: cantidad` por cada letra, en el orden en que aparece por primera vez.',
      starterCode:
        "const palabra = require('fs').readFileSync(0, 'utf8').trim();\nconst conteo = {};\n",
      solution:
        "const palabra = require('fs').readFileSync(0, 'utf8').trim();\nconst conteo = {};\nfor (const letra of palabra) {\n  conteo[letra] = (conteo[letra] ?? 0) + 1;\n}\nfor (const [letra, cantidad] of Object.entries(conteo)) {\n  console.log(`${letra}: ${cantidad}`);\n}\n",
      difficulty: 3,
      testCases: [
        {
          input: 'hola',
          expectedOutput: 'h: 1\no: 1\nl: 1\na: 1',
          isHidden: false,
        },
        { input: 'casa', expectedOutput: 'c: 1\na: 2\ns: 1', isHidden: false },
        { input: 'aaa', expectedOutput: 'a: 3', isHidden: true },
      ],
    },
    {
      type: 'bug',
      prompt:
        'Este código debería imprimir la edad con un decimal, pero lanza un error. ¿Qué línea falla?',
      difficulty: 2,
      payload: {
        lines: [
          'const persona = { nombre: "Luis", edad: 30 };',
          'console.log(persona.nombre);',
          'console.log(persona.edad.toFixed(1));',
          'console.log(persona.Edad.toFixed(1));',
        ],
        buggyLineIndex: 3,
        explanation:
          'Los nombres de propiedad distinguen mayúsculas: `persona.Edad` no existe (es `undefined`), y `undefined.toFixed(1)` lanza TypeError. La propiedad es `edad`.',
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'const p = { a: 1, b: 2 };\np.c = 3;\ndelete p.a;\nconsole.log(Object.keys(p).length);',
        options: ['1', '2', '3', '4'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt:
        'Comprueba si existe la propiedad `edad` y cuenta las propiedades del objeto.',
      difficulty: 2,
      payload: {
        template:
          'const usuario = { nombre: "Ana", edad: 20 };\nconsole.log("edad" {{0}} usuario);\nconsole.log({{1}}.keys(usuario).length);',
        blanks: ['in', 'Object'],
      },
    },
    {
      type: 'code',
      prompt:
        'La primera línea es `N`; las `N` siguientes tienen `fruta cantidad`. Acumula las cantidades en un objeto (la misma fruta se suma) e imprime `fruta: total`, en el orden en que apareció cada una.',
      starterCode: `${LINEAS}const inventario = {};\n`,
      solution:
        LINEAS +
        'const n = Number(lineas[0]);\nconst inventario = {};\nfor (let i = 1; i <= n; i++) {\n  const [fruta, cantidad] = lineas[i].split(" ");\n  inventario[fruta] = (inventario[fruta] ?? 0) + Number(cantidad);\n}\nfor (const [fruta, total] of Object.entries(inventario)) {\n  console.log(`${fruta}: ${total}`);\n}\n',
      difficulty: 3,
      testCases: [
        {
          input: '3\nuva 2\npera 1\nuva 3',
          expectedOutput: 'uva: 5\npera: 1',
          isHidden: false,
        },
        { input: '1\nkiwi 4', expectedOutput: 'kiwi: 4', isHidden: false },
        { input: '2\na 1\nb 1', expectedOutput: 'a: 1\nb: 1', isHidden: true },
      ],
    },
  ],
};
