import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { FIN, INCLUDES_EXT } from './common';

const PLANTILLA_EXT = `${INCLUDES_EXT}int main() {\n  // TODO\n  return 0;\n}\n`;

export const conjuntos: SeedLesson = {
  title: 'Set',
  xpReward: 10,
  contentMarkdown: md`
# Set

Un **set** (conjunto) guarda valores **sin repetir** y los mantiene **ordenados**. Sirve para quitar duplicados y para preguntar si algo ya está.

## Crear y usar

§§§cpp
#include <set>

set<string> vistos;

vistos.insert("ana");
vistos.insert("luis");
vistos.insert("ana"); // ya estaba: no se agrega otra vez

cout << vistos.size() << endl; // 2
cout << vistos.count("ana") << endl; // 1 (está)
cout << vistos.count("eva") << endl; // 0 (no está)
§§§

§insert§ ignora los repetidos y §count§ devuelve 1 o 0, así que se usa como "¿está?".

## Saber si un valor ya existía

§insert§ devuelve un par: un iterador y un §bool§ que dice si **realmente se agregó**:

§§§cpp
bool nuevo = vistos.insert("eva").second; // true si no estaba
§§§

## Recorrer: en orden

§§§cpp
for (const string& nombre : vistos) {
cout << nombre << endl; // siempre ordenados
}
§§§

## Quitar duplicados de un vector

§§§cpp
vector<int> v = {3, 1, 3, 2, 1};
set<int> unicos(v.begin(), v.end()); // {1, 2, 3}
§§§

Al pasar por un §set§ los valores quedan sin repetir **y ordenados**.

## Borrar y buscar

§§§cpp
vistos.erase("luis");
auto it = vistos.find("ana");
if (it != vistos.end()) {
cout << "encontrado" << endl;
}
§§§

## Operaciones entre conjuntos

§§§cpp
set<int> a = {1, 2, 3};
set<int> b = {2, 3, 4};

for (int x : a) {
if (b.count(x) > 0) {
cout << x << " "; // intersección: 2 3
}
}
§§§

## Recuerda

- Un §set§ no admite repetidos y recorre sus valores en orden.
- §count§ es la forma más corta de preguntar "¿está?".
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'set<int> s = {1, 2, 2, 3, 3, 3};\ncout << s.size();',
        options: ['6', '3', '1', '2'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'vector<int> v = {3, 1, 3, 2};\nset<int> s(v.begin(), v.end());\nfor (int x : s) cout << x;',
        options: ['3132', '123', '312', '321'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué devuelve `s.insert(5).second` si el 5 ya estaba?',
      difficulty: 2,
      payload: {
        code: 'set<int> s = {5};\nbool nuevo = s.insert(5).second;',
        options: ['true', 'false', '5', 'Lanza un error'],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Agrega un valor y pregunta si está.',
      difficulty: 1,
      payload: {
        template: 'vistos.{{0}}("ana");\ncout << vistos.{{1}}("ana");',
        blanks: ['insert', 'count'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El programa debería detectar un repetido y no lo hace. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'set<int> vistos;',
          'int x = 4;',
          'vistos.insert(x);',
          'bool repetido = vistos.count(x) == 0;',
          'cout << (repetido ? "repetido" : "nuevo");',
        ],
        buggyLineIndex: 3,
        explanation:
          'Después de insertar, count vale 1: la condición para "repetido" estaba invertida y además se comprueba después de insertar. Hay que preguntar antes de insertar (count(x) > 0).',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas que quitan los duplicados de un vector.',
      difficulty: 2,
      payload: {
        blocks: [
          'vector<int> v = {4, 4, 5};',
          'set<int> unicos(v.begin(), v.end());',
          'for (int x : unicos) {',
          '  cout << x << " ";',
          '}',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N y luego N números. Imprime cuántos valores **distintos** hay.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  set<int> distintos;\n  for (int i = 0; i < n; i++) {\n    int x;\n    cin >> x;\n    distintos.insert(x);\n  }\n  cout << distintos.size() << endl;\n${FIN}`,
      difficulty: 1,
      testCases: [
        { input: '5\n3 1 3 2 1', expectedOutput: '3', isHidden: false },
        { input: '3\n5 5 5', expectedOutput: '1', isHidden: false },
        { input: '4\n1 2 3 4', expectedOutput: '4', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N y luego N números. Imprímelos sin repetidos y **ordenados de menor a mayor**, separados por un espacio.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  set<int> unicos;\n  for (int i = 0; i < n; i++) {\n    int x;\n    cin >> x;\n    unicos.insert(x);\n  }\n  bool primero = true;\n  for (int x : unicos) {\n    if (!primero) {\n      cout << " ";\n    }\n    cout << x;\n    primero = false;\n  }\n  cout << endl;\n${FIN}`,
      difficulty: 2,
      testCases: [
        { input: '5\n3 1 3 2 1', expectedOutput: '1 2 3', isHidden: false },
        { input: '3\n9 9 9', expectedOutput: '9', isHidden: false },
        { input: '4\n-1 5 -1 0', expectedOutput: '-1 0 5', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee palabras hasta el final de la entrada. Imprime, para cada palabra, `nueva` si es la primera vez que aparece o `repetida` si ya había salido, una por línea.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  set<string> vistas;\n  string palabra;\n  while (cin >> palabra) {\n    if (vistas.count(palabra) > 0) {\n      cout << "repetida" << endl;\n    } else {\n      cout << "nueva" << endl;\n      vistas.insert(palabra);\n    }\n  }\n${FIN}`,
      difficulty: 3,
      testCases: [
        {
          input: 'sol luna sol',
          expectedOutput: 'nueva\nnueva\nrepetida',
          isHidden: false,
        },
        { input: 'a', expectedOutput: 'nueva', isHidden: false },
        {
          input: 'x x x',
          expectedOutput: 'nueva\nrepetida\nrepetida',
          isHidden: true,
        },
      ],
    },
  ],
};
