import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { FIN, INCLUDES_EXT } from './common';

const PLANTILLA_EXT = `${INCLUDES_EXT}int main() {\n  // TODO\n  return 0;\n}\n`;

export const algoritmosTransformar: SeedLesson = {
  title: 'Algoritmos: transformar y contar',
  xpReward: 10,
  contentMarkdown: md`
# Algoritmos: transformar y contar

Muchos bucles que escribes a mano ya existen como algoritmo: sumar, contar, transformar, filtrar. Usarlos hace el código más corto y más claro.

## Sumar con accumulate

§§§cpp
#include <numeric>

vector<int> v = {1, 2, 3, 4};
int suma = accumulate(v.begin(), v.end(), 0); // 10
§§§

El tercer argumento es el **valor inicial** (0). Si sumas decimales, empieza con §0.0§; con §0§ el resultado se trunca a entero.

## Contar

§§§cpp
int unos = count(v.begin(), v.end(), 1); // cuántos valen 1
int pares = count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }); // cuántos cumplen la condición
§§§

## Preguntar por todos o alguno

§§§cpp
bool todosPositivos = all_of(v.begin(), v.end(), [](int x) { return x > 0; });
bool hayCero = any_of(v.begin(), v.end(), [](int x) { return x == 0; });
bool ninguno = none_of(v.begin(), v.end(), [](int x) { return x > 100; });
§§§

## Transformar

§§§cpp
vector<int> dobles(v.size());
transform(v.begin(), v.end(), dobles.begin(), [](int x) { return x * 2; });
§§§

§transform§ aplica la función a cada elemento y escribe el resultado en otro vector (que debe tener el tamaño suficiente).

## Capturar variables en la lambda

Para usar una variable de fuera dentro de la lambda se pone entre los corchetes:

§§§cpp
int umbral = 3;
int mayores = count_if(v.begin(), v.end(), [umbral](int x) { return x > umbral; });
§§§

## Filtrar: erase + remove_if

§§§cpp
v.erase(remove_if(v.begin(), v.end(), [](int x) { return x % 2 != 0; }), v.end());
// se quedan solo los pares
§§§

§remove_if§ mueve los elementos que se conservan al principio y devuelve el nuevo final; §erase§ recorta lo que sobra.

## Quitar repetidos consecutivos

§§§cpp
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());
§§§

## Recuerda

- §accumulate§ suma (el valor inicial decide el tipo del resultado).
- §count_if§, §all_of§ y §any_of§ reciben una condición en forma de lambda.
- Para filtrar de verdad hay que combinar §remove_if§ con §erase§.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'vector<int> v = {1, 2, 3, 4};\ncout << accumulate(v.begin(), v.end(), 0);',
        options: ['4', '10', '24', '0'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'vector<int> v = {1, 2, 3, 4, 6};\ncout << count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; });',
        options: ['2', '3', '5', '0'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Cuánto vale `suma`?',
      difficulty: 3,
      payload: {
        code: 'vector<double> v = {0.5, 0.5, 1.5};\nint suma = accumulate(v.begin(), v.end(), 0);',
        options: ['2.5', '2', '3', '0'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Cuenta cuántos elementos son mayores que 10.',
      difficulty: 2,
      payload: {
        template:
          'int n = {{0}}(v.begin(), v.end(), [](int x) { return x {{1}} 10; });',
        blanks: ['count_if', '>'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El promedio sale con la parte decimal cortada. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'vector<double> v = {1.5, 2.5};',
          'double suma = accumulate(v.begin(), v.end(), 0);',
          'cout << suma / v.size() << endl;',
        ],
        buggyLineIndex: 1,
        explanation:
          'El valor inicial 0 es un int y fuerza la suma a enteros. Debe ser 0.0.',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas que cuentan los pares de un vector.',
      difficulty: 2,
      payload: {
        blocks: [
          'vector<int> v = {1, 2, 3, 4};',
          'int pares = count_if(v.begin(), v.end(), [](int x) {',
          '  return x % 2 == 0;',
          '});',
          'cout << pares << endl;',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N y luego N enteros. Imprime la suma usando `accumulate`.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<int> v(n);\n  for (int i = 0; i < n; i++) {\n    cin >> v[i];\n  }\n  cout << accumulate(v.begin(), v.end(), 0) << endl;\n${FIN}`,
      difficulty: 1,
      testCases: [
        { input: '3\n1 2 3', expectedOutput: '6', isHidden: false },
        { input: '4\n10 -4 7 1', expectedOutput: '14', isHidden: false },
        { input: '1\n5', expectedOutput: '5', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N, luego N enteros y al final un umbral. Imprime cuántos números son **mayores** que el umbral (con `count_if` y una lambda que lo capture).',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<int> v(n);\n  for (int i = 0; i < n; i++) {\n    cin >> v[i];\n  }\n  int umbral;\n  cin >> umbral;\n  int mayores = count_if(v.begin(), v.end(), [umbral](int x) { return x > umbral; });\n  cout << mayores << endl;\n${FIN}`,
      difficulty: 3,
      testCases: [
        { input: '5\n1 5 3 8 4\n3', expectedOutput: '3', isHidden: false },
        { input: '3\n2 2 2\n2', expectedOutput: '0', isHidden: false },
        { input: '2\n10 20\n0', expectedOutput: '2', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N y luego N enteros. Imprime sus cuadrados, separados por un espacio, usando `transform`.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<int> v(n);\n  for (int i = 0; i < n; i++) {\n    cin >> v[i];\n  }\n  vector<int> cuadrados(n);\n  transform(v.begin(), v.end(), cuadrados.begin(), [](int x) { return x * x; });\n  for (int i = 0; i < n; i++) {\n    if (i > 0) {\n      cout << " ";\n    }\n    cout << cuadrados[i];\n  }\n  cout << endl;\n${FIN}`,
      difficulty: 2,
      testCases: [
        { input: '3\n1 2 3', expectedOutput: '1 4 9', isHidden: false },
        { input: '2\n-4 5', expectedOutput: '16 25', isHidden: false },
        { input: '1\n0', expectedOutput: '0', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N y luego N enteros. Elimina los impares con `erase` + `remove_if` e imprime los pares que quedan, separados por un espacio (o `ninguno` si no queda ninguno).',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<int> v(n);\n  for (int i = 0; i < n; i++) {\n    cin >> v[i];\n  }\n  v.erase(remove_if(v.begin(), v.end(), [](int x) { return x % 2 != 0; }), v.end());\n  if (v.empty()) {\n    cout << "ninguno" << endl;\n  } else {\n    for (int i = 0; i < v.size(); i++) {\n      if (i > 0) {\n        cout << " ";\n      }\n      cout << v[i];\n    }\n    cout << endl;\n  }\n${FIN}`,
      difficulty: 3,
      testCases: [
        { input: '6\n1 2 3 4 5 6', expectedOutput: '2 4 6', isHidden: false },
        { input: '3\n1 3 5', expectedOutput: 'ninguno', isHidden: false },
        { input: '4\n8 8 3 0', expectedOutput: '8 8 0', isHidden: true },
      ],
    },
  ],
};
