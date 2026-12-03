import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { FIN, INCLUDES_EXT } from './common';

const PLANTILLA_EXT = `${INCLUDES_EXT}int main() {\n  // TODO\n  return 0;\n}\n`;

export const algoritmosOrdenar: SeedLesson = {
  title: 'Algoritmos: ordenar y buscar',
  xpReward: 10,
  contentMarkdown: md`
# Algoritmos: ordenar y buscar

La biblioteca estándar trae algoritmos ya escritos y muy optimizados en §<algorithm>§. Casi todos reciben **un rango** con dos iteradores: §v.begin()§ (el inicio) y §v.end()§ (justo después del último).

## sort

§§§cpp
vector<int> v = {5, 2, 9, 1};

sort(v.begin(), v.end()); // 1 2 5 9
sort(v.begin(), v.end(), greater<int>()); // 9 5 2 1 (de mayor a menor)
§§§

## Un criterio propio con lambda

Una **lambda** es una función pequeña escrita en el mismo lugar donde se usa:

§§§cpp
vector<string> palabras = {"casa", "sol", "arbol"};

sort(palabras.begin(), palabras.end(),
[](const string& a, const string& b) {
return a.size() < b.size(); // de más corta a más larga
});
§§§

Una lambda se escribe §[](parámetros) { cuerpo }§. Debe devolver §true§ cuando el primero va **antes** que el segundo.

## Ordenar structs

§§§cpp
struct Persona { string nombre; int edad; };

vector<Persona> grupo = {{"Ana", 30}, {"Luis", 20}};
sort(grupo.begin(), grupo.end(),
[](const Persona& a, const Persona& b) { return a.edad < b.edad; });
§§§

## stable_sort

§sort§ no garantiza el orden entre elementos que empatan. Con §stable_sort§, los empatados **conservan el orden original**.

## Buscar

§§§cpp
auto it = find(v.begin(), v.end(), 9);
if (it != v.end()) {
cout << "en la posición " << (it - v.begin()) << endl;
}

bool esta = binary_search(v.begin(), v.end(), 5); // exige el vector ORDENADO
§§§

- §find§ recorre uno a uno y sirve con cualquier vector.
- §binary_search§ es mucho más rápido, pero el vector debe estar ordenado.

## Máximo, mínimo e inversión

§§§cpp
int mayor = *max_element(v.begin(), v.end());
int menor = *min_element(v.begin(), v.end());
reverse(v.begin(), v.end());
§§§

§max_element§ devuelve un **iterador**; el §*§ delante obtiene el valor.

## Recuerda

- Los algoritmos trabajan sobre rangos: §begin()§ hasta §end()§.
- Una lambda permite elegir cualquier criterio de orden.
- §binary_search§ solo es correcto sobre datos ordenados.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'vector<int> v = {5, 2, 9, 1};\nsort(v.begin(), v.end(), greater<int>());\ncout << v[0] << v[3];',
        options: ['19', '91', '52', '95'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'vector<string> p = {"casa", "sol", "arbol"};\nsort(p.begin(), p.end(), [](const string& a, const string& b) {\n  return a.size() < b.size();\n});\ncout << p[0];',
        options: ['casa', 'sol', 'arbol', 'Error de compilación'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué hace `*max_element(v.begin(), v.end())`?',
      difficulty: 2,
      payload: {
        code: 'vector<int> v = {4, 8, 2};\ncout << *max_element(v.begin(), v.end());',
        options: [
          'Imprime la posición del mayor',
          'Imprime el valor mayor (8)',
          'Ordena el vector',
          'Imprime una dirección de memoria',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Ordena el vector de menor a mayor.',
      difficulty: 1,
      payload: {
        template: '{{0}}(v.{{1}}(), v.end());',
        blanks: ['sort', 'begin'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El resultado de la búsqueda es incorrecto. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'vector<int> v = {9, 2, 7, 4};',
          'bool esta = binary_search(v.begin(), v.end(), 7);',
          'cout << (esta ? "esta" : "no esta");',
        ],
        buggyLineIndex: 1,
        explanation:
          'binary_search exige un vector ordenado y este no lo está. Hay que ordenarlo antes con sort.',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas que ordenan un vector y muestran el mayor.',
      difficulty: 2,
      payload: {
        blocks: [
          'vector<int> v = {3, 8, 1};',
          'sort(v.begin(), v.end());',
          'cout << v.back() << endl;',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N y luego N enteros. Imprímelos ordenados de **mayor a menor**, separados por un espacio.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<int> v(n);\n  for (int i = 0; i < n; i++) {\n    cin >> v[i];\n  }\n  sort(v.begin(), v.end(), greater<int>());\n  for (int i = 0; i < n; i++) {\n    if (i > 0) {\n      cout << " ";\n    }\n    cout << v[i];\n  }\n  cout << endl;\n${FIN}`,
      difficulty: 2,
      testCases: [
        { input: '4\n5 3 9 1', expectedOutput: '9 5 3 1', isHidden: false },
        { input: '3\n2 2 1', expectedOutput: '2 2 1', isHidden: false },
        { input: '1\n7', expectedOutput: '7', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee N y luego N palabras. Imprímelas ordenadas **por longitud** (más cortas primero) y, si empatan, en orden alfabético, una por línea.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<string> palabras(n);\n  for (int i = 0; i < n; i++) {\n    cin >> palabras[i];\n  }\n  sort(palabras.begin(), palabras.end(), [](const string& a, const string& b) {\n    if (a.size() != b.size()) {\n      return a.size() < b.size();\n    }\n    return a < b;\n  });\n  for (const string& p : palabras) {\n    cout << p << endl;\n  }\n${FIN}`,
      difficulty: 3,
      testCases: [
        {
          input: '4\ncasa\nsol\narbol\nmar',
          expectedOutput: 'mar\nsol\ncasa\narbol',
          isHidden: false,
        },
        { input: '2\nb\na', expectedOutput: 'a\nb', isHidden: false },
        {
          input: '3\nccc\naa\nb',
          expectedOutput: 'b\naa\nccc',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N, luego N enteros y al final un número a buscar. Ordena el vector e imprime `si` o `no` según esté, usando `binary_search`.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  vector<int> v(n);\n  for (int i = 0; i < n; i++) {\n    cin >> v[i];\n  }\n  int buscado;\n  cin >> buscado;\n  sort(v.begin(), v.end());\n  cout << (binary_search(v.begin(), v.end(), buscado) ? "si" : "no") << endl;\n${FIN}`,
      difficulty: 2,
      testCases: [
        { input: '4\n9 2 7 4\n7', expectedOutput: 'si', isHidden: false },
        { input: '3\n1 2 3\n8', expectedOutput: 'no', isHidden: false },
        { input: '1\n5\n5', expectedOutput: 'si', isHidden: true },
      ],
    },
  ],
};
