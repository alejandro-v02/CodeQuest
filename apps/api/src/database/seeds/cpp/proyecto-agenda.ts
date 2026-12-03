import type { SeedLesson } from '../curriculum.data';
import { md } from '../md';
import { INCLUDES_EXT } from './common';

export const proyectoAgenda: SeedLesson = {
  title: 'Proyecto: agenda de contactos',
  xpReward: 20,
  contentMarkdown: md`
# Proyecto: agenda de contactos

Vas a construir una agenda que guarda teléfonos por nombre y responde a comandos: agregar, buscar, borrar y listar.

## Paso 1: el almacén

Un §map§ de nombre a teléfono mantiene los contactos **ordenados por nombre** y evita repetidos:

§§§cpp
map<string, string> agenda;
§§§

## Paso 2: leer comandos

Cada línea empieza con la orden. §cin >>§ lee la palabra y, según sea, el resto de los datos:

§§§cpp
string comando;
while (cin >> comando) {
if (comando == "agregar") {
string nombre, telefono;
cin >> nombre >> telefono;
agenda[nombre] = telefono; // si ya existía, se actualiza
} else if (comando == "buscar") {
string nombre;
cin >> nombre;
// ...
}
}
§§§

## Paso 3: buscar sin modificar

Recuerda que §agenda[nombre]§ **crea** el contacto si no existe. Para consultar se usa §find§:

§§§cpp
auto it = agenda.find(nombre);
if (it != agenda.end()) {
cout << it->second << endl;
} else {
cout << "no existe" << endl;
}
§§§

## Paso 4: borrar y listar

§§§cpp
agenda.erase(nombre); // no pasa nada si no existía

for (const auto& contacto : agenda) {
cout << contacto.first << ": " << contacto.second << endl;
}
§§§

## Paso 5: organizar con funciones

Cada comando puede ser una función pequeña que recibe la agenda **por referencia**:

§§§cpp
void agregar(map<string, string>& agenda, const string& nombre, const string& tel) {
agenda[nombre] = tel;
}
§§§

## Qué has practicado

§map§ con claves de texto, lectura de comandos, §find§ frente a §[]§, referencias y funciones pequeñas.
  `,
  exercises: [
    {
      type: 'quiz',
      prompt: '¿Qué imprime este código?',
      difficulty: 1,
      payload: {
        code: 'map<string, string> a;\na["Ana"] = "111";\na["Ana"] = "222";\ncout << a.size() << " " << a["Ana"];',
        options: ['2 111', '1 222', '1 111', '2 222'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿Cuántos contactos hay después de ejecutar esto?',
      difficulty: 2,
      payload: {
        code: 'map<string, string> a;\na["Ana"] = "111";\nstring t = a["Luis"];\ncout << a.size();',
        options: ['1', '2', '0', 'Error'],
        correctIndex: 1,
      },
    },
    {
      type: 'quiz',
      prompt: '¿En qué orden se listan los contactos?',
      difficulty: 2,
      payload: {
        code: 'map<string, string> a;\na["Zoe"] = "1";\na["Ana"] = "2";\na["Mia"] = "3";\nfor (const auto& c : a) cout << c.first << " ";',
        options: [
          'Zoe Ana Mia',
          'Ana Mia Zoe',
          'Mia Ana Zoe',
          'El orden en que se agregaron',
        ],
        correctIndex: 1,
      },
    },
    {
      type: 'fill',
      prompt: 'Busca un contacto sin crearlo y comprueba si existe.',
      difficulty: 2,
      payload: {
        template:
          'auto it = agenda.{{0}}(nombre);\nif (it != agenda.{{1}}()) {\n  cout << it->second;\n}',
        blanks: ['find', 'end'],
      },
    },
    {
      type: 'bug',
      prompt:
        'La agenda crece con contactos fantasma al buscar. ¿Qué línea tiene el problema?',
      difficulty: 3,
      payload: {
        lines: [
          'map<string, string> agenda;',
          'agenda["Ana"] = "111";',
          'string buscado = "Luis";',
          'if (agenda[buscado] != "") cout << agenda[buscado];',
          'cout << agenda.size() << endl;',
        ],
        buggyLineIndex: 3,
        explanation:
          'Consultar con [] crea la entrada vacía de "Luis". Hay que usar agenda.count(buscado) > 0 o find.',
      },
    },
    {
      type: 'sort',
      prompt:
        'Ordena las líneas que buscan un nombre y muestran su teléfono o `no existe`.',
      difficulty: 2,
      payload: {
        blocks: [
          'auto it = agenda.find(nombre);',
          'if (it != agenda.end()) {',
          '  cout << it->second << endl;',
          '} else {',
          '  cout << "no existe" << endl;',
          '}',
        ],
      },
    },
    {
      type: 'code',
      prompt:
        'Cada línea es un comando: `agregar <nombre> <telefono>`, `buscar <nombre>` (imprime el teléfono o `no existe`) o `borrar <nombre>`. Procésalos con un `map`.',
      starterCode: `${INCLUDES_EXT}int main() {\n  map<string, string> agenda;\n  string comando, nombre;\n  while (cin >> comando >> nombre) {\n    // TODO\n  }\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}int main() {\n  map<string, string> agenda;\n  string comando, nombre;\n  while (cin >> comando >> nombre) {\n    if (comando == "agregar") {\n      string telefono;\n      cin >> telefono;\n      agenda[nombre] = telefono;\n    } else if (comando == "buscar") {\n      auto it = agenda.find(nombre);\n      if (it != agenda.end()) {\n        cout << it->second << endl;\n      } else {\n        cout << "no existe" << endl;\n      }\n    } else {\n      agenda.erase(nombre);\n    }\n  }\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'agregar Ana 111\nbuscar Ana\nbuscar Luis',
          expectedOutput: '111\nno existe',
          isHidden: false,
        },
        {
          input: 'agregar Ana 111\nborrar Ana\nbuscar Ana',
          expectedOutput: 'no existe',
          isHidden: false,
        },
        {
          input: 'agregar Eva 5\nagregar Eva 9\nbuscar Eva',
          expectedOutput: '9',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `agregar <nombre> <telefono>`. Al terminar la entrada, imprime la agenda **ordenada por nombre**, como `<nombre>: <telefono>`, y en la última línea `total: <cantidad>`.',
      starterCode: `${INCLUDES_EXT}int main() {\n  map<string, string> agenda;\n  string comando, nombre, telefono;\n  while (cin >> comando >> nombre >> telefono) {\n    // TODO\n  }\n  // TODO\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}int main() {\n  map<string, string> agenda;\n  string comando, nombre, telefono;\n  while (cin >> comando >> nombre >> telefono) {\n    agenda[nombre] = telefono;\n  }\n  for (const auto& contacto : agenda) {\n    cout << contacto.first << ": " << contacto.second << endl;\n  }\n  cout << "total: " << agenda.size() << endl;\n  return 0;\n}\n`,
      difficulty: 2,
      testCases: [
        {
          input: 'agregar Zoe 1\nagregar Ana 2',
          expectedOutput: 'Ana: 2\nZoe: 1\ntotal: 2',
          isHidden: false,
        },
        {
          input: 'agregar Eva 5',
          expectedOutput: 'Eva: 5\ntotal: 1',
          isHidden: false,
        },
        {
          input: 'agregar a 1\nagregar a 2\nagregar b 3',
          expectedOutput: 'a: 2\nb: 3\ntotal: 2',
          isHidden: true,
        },
      ],
    },
    {
      type: 'code',
      prompt:
        'Cada línea es `agregar <nombre> <telefono>` o `buscar <prefijo>`. Con `buscar`, imprime los nombres que **empiezan** por ese prefijo, ordenados y en una línea separados por espacio (o `ninguno`).',
      starterCode: `${INCLUDES_EXT}int main() {\n  map<string, string> agenda;\n  string comando, dato;\n  while (cin >> comando >> dato) {\n    // TODO\n  }\n  return 0;\n}\n`,
      solution: `${INCLUDES_EXT}int main() {\n  map<string, string> agenda;\n  string comando, dato;\n  while (cin >> comando >> dato) {\n    if (comando == "agregar") {\n      string telefono;\n      cin >> telefono;\n      agenda[dato] = telefono;\n    } else {\n      vector<string> coinciden;\n      for (const auto& contacto : agenda) {\n        if (contacto.first.compare(0, dato.size(), dato) == 0) {\n          coinciden.push_back(contacto.first);\n        }\n      }\n      if (coinciden.empty()) {\n        cout << "ninguno" << endl;\n      } else {\n        for (int i = 0; i < coinciden.size(); i++) {\n          if (i > 0) {\n            cout << " ";\n          }\n          cout << coinciden[i];\n        }\n        cout << endl;\n      }\n    }\n  }\n  return 0;\n}\n`,
      difficulty: 3,
      testCases: [
        {
          input: 'agregar Ana 1\nagregar Andres 2\nagregar Luis 3\nbuscar An',
          expectedOutput: 'Ana Andres',
          isHidden: false,
        },
        {
          input: 'agregar Ana 1\nbuscar Z',
          expectedOutput: 'ninguno',
          isHidden: false,
        },
        {
          input: 'agregar Mia 1\nagregar Max 2\nbuscar M',
          expectedOutput: 'Max Mia',
          isHidden: true,
        },
      ],
    },
  ],
};
