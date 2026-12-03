# C++ en el sandbox (Piston)

Notas para quien escriba ejercicios de C++ o toque su ejecución.

## Cómo se ejecuta

Piston compila `main.cpp` con **g++ 10.2** y ejecuta el binario. Un error de compilación impide la ejecución: el mensaje de g++ llega como salida, por ejemplo `main.cpp.cpp:2:22: error: invalid conversion from 'const char*' to 'int'`.

## Qué se comprobó

- Compila `vector`, `auto`, `for` por rangos, `map` y C++17 (por ejemplo, enlaces estructurados).
- Lee la entrada con `std::cin` y `std::getline`; las clases y los punteros funcionan.
- Cada ejecución tarda entre 2 y 7 s (compilación incluida), más que Python o JavaScript. Por eso el verificador usa pocos trabajos en paralelo para C++.

## Convención de entrada y salida

Cada caso de prueba entrega la entrada **un valor por línea** por la entrada estándar y se compara la salida estándar sin espacios finales. Los ejercicios que leen texto usan `std::getline`; los que leen números, `std::cin >>`.

## Ruta de C++

| Módulo                      | Lecciones                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------ |
| Fundamentos                 | Variables y tipos, Tipos de datos básicos, Condicionales, Bucles, Funciones, Arrays y vectores, Structs |
| Cadenas y entrada           | Entrada y salida, Cadenas (string), Operaciones con cadenas                          |
| Funciones y memoria         | Parámetros y retorno, Referencias, Punteros, const y buenas prácticas                |
| Clases                      | Clases y objetos, Constructores y encapsulación, Herencia y polimorfismo             |
| Errores y depuración        | Leer errores del compilador, Excepciones                                             |
| Mini proyectos              | Calculadora, Inventario, Notas de estudiantes                                        |
| Colecciones y algoritmos    | Map, Set, Algoritmos: ordenar y buscar, Algoritmos: transformar y contar             |
| C++ moderno                 | Plantillas de función, Plantillas de clase, Punteros inteligentes, Proyecto: agenda de contactos |


## Estado

Las 30 lecciones están escritas, con sus ejercicios verificados en Piston (`npm run verify:piston`), y C++ está disponible en la app. Para comprobar la ruta completa a través de la API: `npm run smoke -- cpp`.
