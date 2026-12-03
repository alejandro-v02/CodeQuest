import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { FIN, INCLUDES_EXT } from './common';

export const plantillasFuncion: SeedLesson = {
  title: 'Plantillas de función',
  xpReward: 10,
  contentMarkdown: md`
# Plantillas de función

Imagina que necesitas una función que devuelva el mayor de dos valores. Para enteros, otra para decimales, otra para textos... siempre el mismo código con un tipo distinto. Una **plantilla** (_template_) escribe la función **una sola vez** para cualquier tipo.

## El problema

§§§cpp
int mayorInt(int a, int b) { return a > b ? a : b; }
double mayorDouble(double a, double b) { return a > b ? a : b; }
string mayorString(string a, string b) { return a > b ? a : b; }
§§§

## La plantilla

§§§cpp
template <typename T>
T mayor(T a, T b) {
return a > b ? a : b;
}

cout << mayor(3, 7) << endl; // 7 (T = int)
cout << mayor(2.5, 1.5) << endl; // 2.5 (T = double)
cout << mayor(string("a"), string("b")) << endl; // b (T = string)
§§§

- §template <typename T>§ declara un **tipo genérico** llamado §T§.
- §T§ se puede usar en parámetros, en el retorno y dentro de la función.
- El compilador **deduce** §T§ a partir de los argumentos y genera la versión que hace falta.

## Indicar el tipo a mano

§§§cpp
cout << mayor<double>(3, 7.5) << endl; // fuerza T = double
§§§

Si los argumentos son de tipos distintos (§mayor(3, 7.5)§), la deducción falla: un §int§ y un §double§ no pueden ser el mismo §T§. Se arregla con §mayor<double>(3, 7.5)§.

## Varios tipos genéricos

§§§cpp
template <typename A, typename B>
void mostrarPar(A primero, B segundo) {
cout << primero << " y " << segundo << endl;
}

mostrarPar(1, "uno"); // 1 y uno
§§§

## Plantillas con vectores

§§§cpp
template <typename T>
T suma(const vector<T>& v) {
T total = T(); // 0 para números, "" para textos
for (const T& x : v) {
total = total + x;
}
return total;
}
§§§

## El tipo debe saber hacer lo que la plantilla pide

§§§cpp
mayor(Persona(), Persona()); // ERROR: Persona no tiene operador >
§§§

La plantilla usa §>§ y §+§. Si el tipo no los soporta, el compilador da un error (largo) en el momento de usarla.

## Recuerda

- §template <typename T>§ + §T§ = una función para muchos tipos.
- El compilador crea una versión por cada tipo con el que la uses.
- Dos argumentos de tipos distintos no pueden compartir un mismo §T§ sin indicarlo.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'template <typename T>\nT mayor(T a, T b) { return a > b ? a : b; }\n\ncout << mayor(3, 7) << " " << mayor(2.5, 1.5);',
        options: ['3 1.5', '7 2.5', '7 1.5', '3 2.5'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué ocurre al compilar `mayor(3, 7.5)` con esta plantilla?',
      difficulty: 3,
      payload: {
        code: 'template <typename T>\nT mayor(T a, T b) { return a > b ? a : b; }\n\ncout << mayor(3, 7.5);',
        options: [
          'Imprime 7.5',
          'Error: no se puede deducir T (int y double)',
          'Imprime 7',
          'Imprime 3',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Quién decide qué tipo es `T`?',
      difficulty: 1,
      payload: {
        code: 'template <typename T>\nT doble(T x) { return x + x; }\n\ndoble(4);',
        options: [
          'El programador, escribiéndolo siempre',
          'El compilador, a partir del argumento (aquí int)',
          'Se decide al ejecutar el programa',
          'Siempre es double',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Declara la plantilla para cualquier tipo `T`.',
      difficulty: 1,
      payload: {
        template: '{{0}} <typename {{1}}>\nT doble(T x) {\n  return x + x;\n}',
        blanks: ['template', 'T'],
      },
    },
    {
      type: 'bug',
      prompt: 'El compilador rechaza la llamada. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'template <typename T>',
          'T menor(T a, T b) { return a < b ? a : b; }',
          'int main() {',
          '  cout << menor(4, 2.5);',
          '}',
        ],
        buggyLineIndex: 3,
        explanation:
          '4 es int y 2.5 es double: T no se puede deducir. Hay que escribir menor<double>(4, 2.5) o usar dos valores del mismo tipo.',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas de la plantilla que devuelve el menor de dos valores.',
      difficulty: 2,
      payload: {
        blocks: [
          'template <typename T>',
          'T menor(T a, T b) {',
          '  return a < b ? a : b;',
          '}',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Completa la plantilla `mayor`. Lee dos enteros e imprime el mayor; después lee dos palabras e imprime la que va **última** alfabéticamente.',
      starterCode: `${INCLUDES_EXT}template <typename T>\nT mayor(T a, T b) {\n  // TODO\n}\n\nint main() {\n  int x, y;\n  string p, q;\n  cin >> x >> y >> p >> q;\n  cout << mayor(x, y) << endl;\n  cout << mayor(p, q) << endl;\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}template <typename T>\nT mayor(T a, T b) {\n  return a > b ? a : b;\n}\n\nint main() {\n  int x, y;\n  string p, q;\n  cin >> x >> y >> p >> q;\n  cout << mayor(x, y) << endl;\n  cout << mayor(p, q) << endl;\n  return 0;\n}\n`,
      difficulty: 2,
      testCases: [
        { input: '3 7\nsol luna', expectedOutput: '7\nsol', isHidden: false },
        { input: '-5 -9\nana zoe', expectedOutput: '-5\nzoe', isHidden: false },
        { input: '4 4\nb a', expectedOutput: '4\nb', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Escribe la plantilla `contar(v, valor)` que devuelve cuántas veces aparece `valor` en el vector. Lee N números y un valor, y cuenta; luego lee N palabras y una palabra, y cuenta.',
      starterCode: `${INCLUDES_EXT}template <typename T>\nint contar(const vector<T>& v, const T& valor) {\n  // TODO\n  return 0;\n}\n\nint main() {\n  int n;\n  cin >> n;\n  vector<int> numeros(n);\n  for (int i = 0; i < n; i++) cin >> numeros[i];\n  int buscado;\n  cin >> buscado;\n  cout << contar(numeros, buscado) << endl;\n\n  int m;\n  cin >> m;\n  vector<string> palabras(m);\n  for (int i = 0; i < m; i++) cin >> palabras[i];\n  string palabra;\n  cin >> palabra;\n  cout << contar(palabras, palabra) << endl;\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}template <typename T>\nint contar(const vector<T>& v, const T& valor) {\n  int veces = 0;\n  for (const T& x : v) {\n    if (x == valor) {\n      veces++;\n    }\n  }\n  return veces;\n}\n\nint main() {\n  int n;\n  cin >> n;\n  vector<int> numeros(n);\n  for (int i = 0; i < n; i++) cin >> numeros[i];\n  int buscado;\n  cin >> buscado;\n  cout << contar(numeros, buscado) << endl;\n\n  int m;\n  cin >> m;\n  vector<string> palabras(m);\n  for (int i = 0; i < m; i++) cin >> palabras[i];\n  string palabra;\n  cin >> palabra;\n  cout << contar(palabras, palabra) << endl;\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: '5\n1 2 2 3 2\n2\n3\nsol luna sol\nsol',
          expectedOutput: '3\n2',
          isHidden: false,
        },
        {
          input: '2\n5 5\n7\n1\na\nb',
          expectedOutput: '0\n0',
          isHidden: false,
        },
        { input: '1\n9\n9\n2\nx x\nx', expectedOutput: '1\n2', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Escribe la plantilla `sumar(v)` que suma los elementos de un vector de cualquier tipo numérico. Lee N enteros e imprime su suma; luego lee M decimales e imprime su suma con 1 decimal.',
      starterCode: `${INCLUDES_EXT}template <typename T>\nT sumar(const vector<T>& v) {\n  // TODO\n  return T();\n}\n\nint main() {\n  int n;\n  cin >> n;\n  vector<int> enteros(n);\n  for (int i = 0; i < n; i++) cin >> enteros[i];\n  cout << sumar(enteros) << endl;\n\n  int m;\n  cin >> m;\n  vector<double> decimales(m);\n  for (int i = 0; i < m; i++) cin >> decimales[i];\n  cout << fixed << setprecision(1) << sumar(decimales) << endl;\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}template <typename T>\nT sumar(const vector<T>& v) {\n  T total = T();\n  for (const T& x : v) {\n    total = total + x;\n  }\n  return total;\n}\n\nint main() {\n  int n;\n  cin >> n;\n  vector<int> enteros(n);\n  for (int i = 0; i < n; i++) cin >> enteros[i];\n  cout << sumar(enteros) << endl;\n\n  int m;\n  cin >> m;\n  vector<double> decimales(m);\n  for (int i = 0; i < m; i++) cin >> decimales[i];\n  cout << fixed << setprecision(1) << sumar(decimales) << endl;\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: '3\n1 2 3\n2\n1.5 2.5',
          expectedOutput: '6\n4.0',
          isHidden: false,
        },
        {
          input: '1\n-4\n3\n0.5 0.5 0.5',
          expectedOutput: '-4\n1.5',
          isHidden: false,
        },
        {
          input: '2\n10 20\n1\n9.9',
          expectedOutput: '30\n9.9',
          isHidden: true,
        },
      ],
    },
  ],
};
