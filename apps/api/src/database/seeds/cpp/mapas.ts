import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { FIN, INCLUDES_EXT } from './common';

const PLANTILLA_EXT = `${INCLUDES_EXT}int main() {\n  // TODO\n  return 0;\n}\n`;

export const mapas: SeedLesson = {
  title: 'Map',
  xpReward: 10,
  contentMarkdown: md`
# Map

Un **map** guarda parejas **clave → valor** y las mantiene **ordenadas por clave**. Buscas por la clave y obtienes su valor.

## Crear y usar

§§§cpp
#include <map>

map<string, int> edades;

edades["Ana"] = 20;
edades["Luis"] = 31;

cout << edades["Ana"] << endl; // 20
cout << edades.size() << endl; // 2
§§§

§map<string, int>§ indica el tipo de la **clave** y el del **valor**.

## Cuidado con el corchete

§§§cpp
cout << edades["Eva"]; // no existe: ¡la crea con valor 0!
cout << edades.size(); // ahora son 3
§§§

Leer con §[]§ una clave que no existe **la agrega**. Para consultar sin modificar:

§§§cpp
if (edades.count("Eva") > 0) { // 1 si existe, 0 si no
cout << edades.at("Eva"); // at() lanza una excepción si no existe
}

auto it = edades.find("Eva");
if (it != edades.end()) {
cout << it->second; // el valor
}
§§§

- §count§ dice si la clave existe.
- §find§ devuelve un iterador: §edades.end()§ significa "no se encontró".
- §it->first§ es la clave e §it->second§ el valor.

## Contar con un map

§§§cpp
map<string, int> conteo;
string palabra;
while (cin >> palabra) {
conteo[palabra]++; // si no existía, parte de 0
}
§§§

## Recorrer: siempre en orden de clave

§§§cpp
for (const auto& par : conteo) {
cout << par.first << ": " << par.second << endl;
}
§§§

Las claves salen **ordenadas** (alfabéticamente si son texto). Si no necesitas el orden y quieres más velocidad, existe §unordered_map§.

## Borrar

§§§cpp
edades.erase("Ana");
§§§

## Recuerda

- §m[clave]§ crea la entrada si no existe; §count§ y §find§ no.
- Un §map§ recorre sus claves en orden.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'map<string, int> m;\nm["a"] = 1;\nm["a"] = 5;\ncout << m["a"] << " " << m.size();',
        options: ['1 2', '5 1', '5 2', '1 1'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'map<string, int> m;\ncout << m["z"] << " " << m.size();',
        options: ['0 0', '0 1', 'Error', '1 1'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿En qué orden salen las claves?',
      difficulty: 2,
      payload: {
        code: 'map<string, int> m;\nm["pera"] = 1;\nm["ana"] = 2;\nm["uva"] = 3;\nfor (const auto& p : m) cout << p.first << " ";',
        options: [
          'pera ana uva',
          'ana pera uva',
          'uva pera ana',
          'En un orden aleatorio',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Cuenta una aparición de la palabra.',
      difficulty: 1,
      payload: {
        template: 'conteo[palabra]{{0}};\ncout << conteo.{{1}}(palabra);',
        blanks: ['++', 'count'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El programa dice que hay 3 productos pero solo se registraron 2. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'map<string, int> stock;',
          'stock["lapiz"] = 10;',
          'stock["regla"] = 4;',
          'if (stock["goma"] > 0) cout << "hay goma" << endl;',
          'cout << stock.size() << endl;',
        ],
        buggyLineIndex: 3,
        explanation:
          'stock["goma"] crea la entrada con valor 0 al consultarla. Hay que usar stock.count("goma") > 0 para no modificar el map.',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas que cuentan las palabras de la entrada.',
      difficulty: 2,
      payload: {
        blocks: [
          'map<string, int> conteo;',
          'string palabra;',
          'while (cin >> palabra) {',
          '  conteo[palabra]++;',
          '}',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee palabras hasta el final de la entrada. Imprime, por cada palabra distinta y **ordenadas alfabéticamente**, `<palabra>: <veces>`.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  map<string, int> conteo;\n  string palabra;\n  while (cin >> palabra) {\n    conteo[palabra]++;\n  }\n  for (const auto& par : conteo) {\n    cout << par.first << ": " << par.second << endl;\n  }\n${FIN}`,
      difficulty: 2,
      testCases: [
        {
          input: 'sol luna sol',
          expectedOutput: 'luna: 1\nsol: 2',
          isHidden: false,
        },
        { input: 'a', expectedOutput: 'a: 1', isHidden: false },
        { input: 'b a b a b', expectedOutput: 'a: 2\nb: 3', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'La primera línea es N; las N siguientes son `producto precio`. La última línea es un producto a consultar. Imprime su precio o `no existe` (sin modificar el map).',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  map<string, int> precios;\n  for (int i = 0; i < n; i++) {\n    string producto;\n    int precio;\n    cin >> producto >> precio;\n    precios[producto] = precio;\n  }\n  string buscado;\n  cin >> buscado;\n  if (precios.count(buscado) > 0) {\n    cout << precios[buscado] << endl;\n  } else {\n    cout << "no existe" << endl;\n  }\n${FIN}`,
      difficulty: 2,
      testCases: [
        {
          input: '2\nlapiz 500\nregla 900\nregla',
          expectedOutput: '900',
          isHidden: false,
        },
        {
          input: '1\nlapiz 500\ngoma',
          expectedOutput: 'no existe',
          isHidden: false,
        },
        { input: '3\na 1\nb 2\nc 3\na', expectedOutput: '1', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `nombre puntos`; un mismo nombre puede repetirse. Imprime el total de puntos por nombre, ordenados por nombre, como `<nombre> <total>`.',
      starterCode: PLANTILLA_EXT,
      solution: `${INCLUDES_EXT}int main() {\n  map<string, int> totales;\n  string nombre;\n  int puntos;\n  while (cin >> nombre >> puntos) {\n    totales[nombre] += puntos;\n  }\n  for (const auto& par : totales) {\n    cout << par.first << " " << par.second << endl;\n  }\n${FIN}`,
      difficulty: 3,
      testCases: [
        {
          input: 'Luis 3\nAna 5\nLuis 4',
          expectedOutput: 'Ana 5\nLuis 7',
          isHidden: false,
        },
        { input: 'Eva 10', expectedOutput: 'Eva 10', isHidden: false },
        {
          input: 'b 1\na 1\nb 4\na 2',
          expectedOutput: 'a 3\nb 5',
          isHidden: true,
        },
      ],
    },
  ],
};
