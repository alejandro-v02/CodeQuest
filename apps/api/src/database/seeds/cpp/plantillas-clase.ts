import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { INCLUDES_EXT } from './common';

export const plantillasClase: SeedLesson = {
  title: 'Plantillas de clase',
  xpReward: 10,
  contentMarkdown: md`
# Plantillas de clase

Igual que una función, una **clase** puede ser genérica. Así se escribe una vez una estructura —una pila, una caja, un par— y sirve para cualquier tipo de dato. De hecho, §vector<int>§ y §map<string, int>§ son plantillas de clase.

## Una caja genérica

§§§cpp
template <typename T>
class Caja {
T contenido;

public:
Caja(T valor) : contenido(valor) {}

T obtener() const { return contenido; }
void guardar(T valor) { contenido = valor; }
};

Caja<int> a(5);
Caja<string> b("hola");

cout << a.obtener() << " " << b.obtener() << endl; // 5 hola
§§§

A diferencia de las funciones, en las clases el tipo hay que indicarlo siempre entre §< >§: §Caja<int>§.

## Una pila (stack)

Una pila guarda elementos y solo deja sacar **el último que entró**:

§§§cpp
template <typename T>
class Pila {
vector<T> datos;

public:
void apilar(const T& x) { datos.push_back(x); }

T desapilar() {
T ultimo = datos.back();
datos.pop_back();
return ultimo;
}

bool vacia() const { return datos.empty(); }
int tamanio() const { return datos.size(); }
};

Pila<int> p;
p.apilar(1);
p.apilar(2);
cout << p.desapilar() << endl; // 2
§§§

## Dos tipos genéricos

§§§cpp
template <typename A, typename B>
struct Par {
A primero;
B segundo;
};

Par<string, int> edad = {"Ana", 20};
§§§

## Parecido a lo que ya usas

- §vector<T>§ es una plantilla de clase.
- §pair<A, B>§ es la versión de la biblioteca de §Par§.
- §stack<T>§ (en §<stack>§) es una pila ya hecha.

## Recuerda

- En una clase genérica el tipo se indica siempre: §Caja<int>§.
- Un solo código sirve para todos los tipos: lo genera el compilador.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'template <typename T>\nclass Caja {\n  T contenido;\n public:\n  Caja(T v) : contenido(v) {}\n  T obtener() const { return contenido; }\n};\n\nCaja<string> c("hola");\ncout << c.obtener();',
        options: ['contenido', 'hola', 'Error de compilación', 'T'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 2,
      payload: {
        code: 'Pila<int> p;\np.apilar(1);\np.apilar(2);\np.apilar(3);\np.desapilar();\ncout << p.desapilar();',
        options: ['1', '2', '3', 'Error'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Cómo se declara una caja que guarda un `double`?',
      difficulty: 1,
      payload: {
        code: 'template <typename T> class Caja { /* ... */ };',
        options: [
          'Caja c(2.5);',
          'Caja<double> c(2.5);',
          'double Caja c(2.5);',
          'Caja(double) c(2.5);',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Declara la clase genérica y crea una caja de enteros.',
      difficulty: 1,
      payload: {
        template:
          '{{0}} <typename T>\nclass Caja {\n  T valor;\n};\n\nCaja<{{1}}> c;',
        blanks: ['template', 'int'],
      },
    },
    {
      type: 'bug',
      prompt:
        'El compilador rechaza este programa. ¿Qué línea tiene el problema?',
      difficulty: 2,
      payload: {
        lines: [
          'template <typename T>',
          'class Caja {',
          ' public:',
          '  T valor;',
          '};',
          'int main() {',
          '  Caja c;',
          '  c.valor = 5;',
          '}',
        ],
        buggyLineIndex: 6,
        explanation:
          'Una clase genérica necesita el tipo entre < >: Caja<int> c;',
      },
    },
    {
      type: 'sort',
      prompt: 'Ordena las líneas de la clase genérica Caja.',
      difficulty: 2,
      payload: {
        blocks: [
          'template <typename T>',
          'class Caja {',
          ' public:',
          '  T valor;',
          '};',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `apilar <n>` o `desapilar`. Procésalas con la clase genérica `Pila`: imprime el valor cada vez que se desapila (si la pila está vacía, imprime `vacia`).',
      starterCode: `${INCLUDES_EXT}template <typename T>\nclass Pila {\n  vector<T> datos;\n\n public:\n  void apilar(const T& x) {\n    // TODO\n  }\n\n  bool vacia() const {\n    // TODO\n    return true;\n  }\n\n  T desapilar() {\n    // TODO\n    return T();\n  }\n};\n\nint main() {\n  Pila<int> pila;\n  string comando;\n  while (cin >> comando) {\n    if (comando == "apilar") {\n      int n;\n      cin >> n;\n      pila.apilar(n);\n    } else if (pila.vacia()) {\n      cout << "vacia" << endl;\n    } else {\n      cout << pila.desapilar() << endl;\n    }\n  }\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}template <typename T>\nclass Pila {\n  vector<T> datos;\n\n public:\n  void apilar(const T& x) {\n    datos.push_back(x);\n  }\n\n  bool vacia() const {\n    return datos.empty();\n  }\n\n  T desapilar() {\n    T ultimo = datos.back();\n    datos.pop_back();\n    return ultimo;\n  }\n};\n\nint main() {\n  Pila<int> pila;\n  string comando;\n  while (cin >> comando) {\n    if (comando == "apilar") {\n      int n;\n      cin >> n;\n      pila.apilar(n);\n    } else if (pila.vacia()) {\n      cout << "vacia" << endl;\n    } else {\n      cout << pila.desapilar() << endl;\n    }\n  }\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'apilar 1\napilar 2\ndesapilar\ndesapilar',
          expectedOutput: '2\n1',
          isHidden: false,
        },
        { input: 'desapilar', expectedOutput: 'vacia', isHidden: false },
        {
          input: 'apilar 5\ndesapilar\ndesapilar\napilar 7\ndesapilar',
          expectedOutput: '5\nvacia\n7',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Lee una frase (una línea) e imprímela **al revés, palabra por palabra**, usando la clase genérica `Pila<string>`.',
      starterCode: `${INCLUDES_EXT}template <typename T>\nclass Pila {\n  vector<T> datos;\n\n public:\n  void apilar(const T& x) { datos.push_back(x); }\n  bool vacia() const { return datos.empty(); }\n  T desapilar() {\n    T ultimo = datos.back();\n    datos.pop_back();\n    return ultimo;\n  }\n};\n\nint main() {\n  string frase;\n  getline(cin, frase);\n  Pila<string> pila;\n  // TODO\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}template <typename T>\nclass Pila {\n  vector<T> datos;\n\n public:\n  void apilar(const T& x) { datos.push_back(x); }\n  bool vacia() const { return datos.empty(); }\n  T desapilar() {\n    T ultimo = datos.back();\n    datos.pop_back();\n    return ultimo;\n  }\n};\n\nint main() {\n  string frase;\n  getline(cin, frase);\n  Pila<string> pila;\n  stringstream flujo(frase);\n  string palabra;\n  while (flujo >> palabra) {\n    pila.apilar(palabra);\n  }\n  bool primera = true;\n  while (!pila.vacia()) {\n    if (!primera) {\n      cout << " ";\n    }\n    cout << pila.desapilar();\n    primera = false;\n  }\n  cout << endl;\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'uno dos tres',
          expectedOutput: 'tres dos uno',
          isHidden: false,
        },
        { input: 'hola', expectedOutput: 'hola', isHidden: false },
        { input: 'a b c d', expectedOutput: 'd c b a', isHidden: true },
      ],
    },
    {
      type: 'code',
      prompt:
        'Usa la clase genérica `Par<A, B>` para leer N líneas `nombre edad` e imprimir el nombre de la persona **mayor** (si hay empate, la primera).',
      starterCode: `${INCLUDES_EXT}template <typename A, typename B>\nstruct Par {\n  A primero;\n  B segundo;\n};\n\nint main() {\n  int n;\n  cin >> n;\n  vector<Par<string, int>> personas;\n  // TODO\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}template <typename A, typename B>\nstruct Par {\n  A primero;\n  B segundo;\n};\n\nint main() {\n  int n;\n  cin >> n;\n  vector<Par<string, int>> personas;\n  for (int i = 0; i < n; i++) {\n    Par<string, int> p;\n    cin >> p.primero >> p.segundo;\n    personas.push_back(p);\n  }\n  Par<string, int> mayor = personas[0];\n  for (const auto& p : personas) {\n    if (p.segundo > mayor.segundo) {\n      mayor = p;\n    }\n  }\n  cout << mayor.primero << endl;\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: '3\nAna 20\nLuis 31\nEva 25',
          expectedOutput: 'Luis',
          isHidden: false,
        },
        {
          input: '2\nPedro 30\nSofia 30',
          expectedOutput: 'Pedro',
          isHidden: false,
        },
        { input: '1\nZoe 5', expectedOutput: 'Zoe', isHidden: true },
      ],
    },
  ],
};
