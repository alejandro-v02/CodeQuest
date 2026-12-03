import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { INCLUDES_EXT } from './common';

export const punterosInteligentes: SeedLesson = {
  title: 'Punteros inteligentes',
  xpReward: 10,
  contentMarkdown: md`
# Punteros inteligentes

Con §new§ y §delete§ tú eres responsable de liberar la memoria, y olvidarlo (o liberar dos veces) produce errores graves. Los **punteros inteligentes** (en §<memory>§) liberan la memoria **solos**, cuando ya nadie la necesita.

## unique_ptr: un solo dueño

§§§cpp
#include <memory>

unique_ptr<int> p = make_unique<int>(42);

cout << *p << endl; // 42 (se usa como un puntero normal)
*p = 7;
// no hace falta delete: se libera al salir del bloque
§§§

Un §unique_ptr§ es el **único dueño** del dato. Por eso **no se puede copiar**:

§§§cpp
unique_ptr<int> q = p; // ERROR: no se puede copiar
unique_ptr<int> q = move(p); // válido: la propiedad pasa a q (p queda vacío)
§§§

## Con clases

§§§cpp
struct Persona {
string nombre;
void saludar() const { cout << "Hola, " << nombre << endl; }
};

auto ana = make_unique<Persona>();
ana->nombre = "Ana";
ana->saludar(); // la flecha, como con punteros normales
§§§

## shared_ptr: varios dueños

§§§cpp
shared_ptr<int> a = make_shared<int>(10);
shared_ptr<int> b = a; // se puede copiar

cout << a.use_count() << endl; // 2 dueños
b.reset(); // b suelta su parte
cout << a.use_count() << endl; // 1
§§§

El dato se libera cuando el **último** dueño se va (el contador llega a 0).

## Polimorfismo sin delete

§§§cpp
vector<unique_ptr<Figura>> figuras;
figuras.push_back(make_unique<Circulo>(2.0));
figuras.push_back(make_unique<Cuadrado>(3.0));

for (const auto& f : figuras) {
cout << f->area() << endl; // sin delete: se liberan solos
}
§§§

## ¿Cuál usar?

- **Por defecto:** §unique_ptr§ (un dueño, sin costo extra).
- §shared_ptr§ solo cuando de verdad varios necesitan compartir el mismo dato.
- Casi nunca hace falta §new§ y §delete§ a mano: usa §make_unique§ y §make_shared§.

## Recuerda

- Un §unique_ptr§ no se copia, se **mueve** con §move§.
- §shared_ptr§ cuenta sus dueños con §use_count()§.
- La memoria se libera sola: se evitan fugas y dobles liberaciones.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'unique_ptr<int> p = make_unique<int>(5);\n*p = *p + 3;\ncout << *p;',
        options: ['5', '8', 'Una dirección', 'Error de compilación'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'shared_ptr<int> a = make_shared<int>(10);\nshared_ptr<int> b = a;\ncout << a.use_count() << " ";\nb.reset();\ncout << a.use_count();',
        options: ['1 1', '2 1', '2 2', '1 0'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué ocurre con la segunda línea?',
      difficulty: 2,
      payload: {
        code: 'unique_ptr<int> p = make_unique<int>(1);\nunique_ptr<int> q = p;',
        options: [
          'q y p apuntan al mismo dato',
          'Error de compilación: un unique_ptr no se puede copiar',
          'q queda vacío',
          'Se copia el valor 1',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Crea un puntero inteligente de un solo dueño con el valor 42.',
      difficulty: 1,
      payload: {
        template: '{{0}}<int> p = {{1}}<int>(42);',
        blanks: ['unique_ptr', 'make_unique'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El compilador rechaza este código. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'auto a = make_unique<int>(1);',
          'auto b = make_unique<int>(2);',
          'b = a;',
          'cout << *b << endl;',
        ],
        buggyLineIndex: 2,
        explanation:
          'Un unique_ptr no se puede copiar. Para pasar la propiedad hay que usar b = move(a);',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que crean un puntero inteligente a una persona y la usan.',
      difficulty: 2,
      payload: {
        blocks: [
          'auto ana = make_unique<Persona>();',
          'ana->nombre = "Ana";',
          'ana->saludar();',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Lee un entero `n`. Guárdalo en un `unique_ptr<int>`, duplícalo **a través del puntero** e imprime el resultado.',
      starterCode: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  // TODO\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  unique_ptr<int> p = make_unique<int>(n);\n  *p = *p * 2;\n  cout << *p << endl;\n  return 0;\n}\n`,
      difficulty: 1,
      testCases: [
        { input: '5', expectedOutput: '10', isHidden: false },
        { input: '-3', expectedOutput: '-6', isHidden: false },
        { input: '0', expectedOutput: '0', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee un entero `n`. Crea un `shared_ptr<int>` con ese valor, haz una copia, e imprime cuántos dueños hay y luego el valor, separados por un espacio.',
      starterCode: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  // TODO\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}int main() {\n  int n;\n  cin >> n;\n  shared_ptr<int> a = make_shared<int>(n);\n  shared_ptr<int> b = a;\n  cout << a.use_count() << " " << *b << endl;\n  return 0;\n}\n`,
      difficulty: 2,
      testCases: [
        { input: '7', expectedOutput: '2 7', isHidden: false },
        { input: '-1', expectedOutput: '2 -1', isHidden: false },
        { input: '100', expectedOutput: '2 100', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `circulo <radio>` o `cuadrado <lado>`. Guarda las figuras en un `vector<unique_ptr<Figura>>` (sin `delete`) e imprime la suma de las áreas con 2 decimales.',
      starterCode: `${INCLUDES_EXT}class Figura {\n public:\n  virtual double area() const = 0;\n  virtual ~Figura() {}\n};\n\nclass Circulo : public Figura {\n  double radio;\n\n public:\n  Circulo(double r) : radio(r) {}\n  double area() const override { return 3.14159265358979 * radio * radio; }\n};\n\nclass Cuadrado : public Figura {\n  double lado;\n\n public:\n  Cuadrado(double l) : lado(l) {}\n  double area() const override { return lado * lado; }\n};\n\nint main() {\n  vector<unique_ptr<Figura>> figuras;\n  string tipo;\n  double medida;\n  while (cin >> tipo >> medida) {\n    // TODO\n  }\n  double total = 0;\n  // TODO\n  cout << fixed << setprecision(2) << total << endl;\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}class Figura {\n public:\n  virtual double area() const = 0;\n  virtual ~Figura() {}\n};\n\nclass Circulo : public Figura {\n  double radio;\n\n public:\n  Circulo(double r) : radio(r) {}\n  double area() const override { return 3.14159265358979 * radio * radio; }\n};\n\nclass Cuadrado : public Figura {\n  double lado;\n\n public:\n  Cuadrado(double l) : lado(l) {}\n  double area() const override { return lado * lado; }\n};\n\nint main() {\n  vector<unique_ptr<Figura>> figuras;\n  string tipo;\n  double medida;\n  while (cin >> tipo >> medida) {\n    if (tipo == "circulo") {\n      figuras.push_back(make_unique<Circulo>(medida));\n    } else {\n      figuras.push_back(make_unique<Cuadrado>(medida));\n    }\n  }\n  double total = 0;\n  for (const auto& f : figuras) {\n    total += f->area();\n  }\n  cout << fixed << setprecision(2) << total << endl;\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'cuadrado 2\ncuadrado 3',
          expectedOutput: '13.00',
          isHidden: false,
        },
        { input: 'circulo 1', expectedOutput: '3.14', isHidden: false },
        {
          input: 'circulo 2\ncuadrado 1',
          expectedOutput: '13.57',
          isHidden: true,
        },
      ],
    },
  ],
};
