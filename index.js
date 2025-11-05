// =====================================
// 1️⃣ MÉTODO some()
// =====================================
console.log("=== some() ===");
const numeros = [3, 7, 10, 18, 21];

// 1. Verifica si hay algún número mayor que 15
const mayorQue15 = numeros.some(num => num > 15);
console.log("¿Hay algún número mayor que 15?", mayorQue15); // true

// 2. Verifica si algún número es par
const hayPar = numeros.some(num => num % 2 === 0);
console.log("¿Hay algún número par?", hayPar); // true



// =====================================
// 2️⃣ MÉTODO every()
// =====================================
console.log("\n=== every() ===");
const edades = [18, 22, 30, 25, 19];

// 1. Verifica si todos son mayores o iguales a 18
const todosMayores = edades.every(edad => edad >= 18);
console.log("¿Todos son mayores o iguales a 18?", todosMayores); // true

// 2. Verifica si todos son números pares
const todosPares = edades.every(edad => edad % 2 === 0);
console.log("¿Todos son pares?", todosPares); // false



// =====================================
// 3️⃣ MÉTODO fill()
// =====================================
console.log("\n=== fill() ===");
let letras = ['a', 'b', 'c', 'd', 'e'];

// 1. Rellena las tres primeras posiciones con 'x'
letras.fill('x', 0, 3);
console.log("Rellenar 3 primeras con 'x':", letras); // ['x', 'x', 'x', 'd', 'e']

// 2. Rellena desde la posición 2 hasta la 4 con 'z'
letras.fill('z', 2, 5);
console.log("Rellenar de 2 a 4 con 'z':", letras); // ['x', 'x', 'z', 'z', 'z']



// =====================================
// 4️⃣ MÉTODO filter()
// =====================================
console.log("\n=== filter() ===");
const productos = [
  { nombre: 'Laptop', precio: 1200 },
  { nombre: 'Mouse', precio: 25 },
  { nombre: 'Teclado', precio: 75 },
  { nombre: 'Monitor', precio: 300 }
];

// 1. Filtra los productos que cuesten más de 100
const caros = productos.filter(p => p.precio > 100);
console.log("Productos con precio > 100:", caros);

// 2. Filtra los productos cuyo nombre tenga más de 5 letras
const nombreLargo = productos.filter(p => p.nombre.length > 5);
console.log("Productos con nombre largo:", nombreLargo);



// =====================================
// 5️⃣ MÉTODO find()
// =====================================
console.log("\n=== find() ===");
const alumnos = [
  { nombre: 'Ana', edad: 17 },
  { nombre: 'Luis', edad: 20 },
  { nombre: 'Carmen', edad: 19 }
];

// 1. Encuentra al primer alumno mayor de 18 años
const mayorEdad = alumnos.find(a => a.edad > 18);
console.log("Primer alumno mayor de 18:", mayorEdad);

// 2. Encuentra al alumno cuyo nombre sea 'Luis'
const alumnoLuis = alumnos.find(a => a.nombre === 'Luis');
console.log("Alumno llamado Luis:", alumnoLuis);



// =====================================
// 6️⃣ MÉTODO findIndex()
// =====================================
console.log("\n=== findIndex() ===");
const frutas = ['manzana', 'plátano', 'pera', 'fresa', 'uva'];

// 1. Encuentra el índice de 'pera'
const indicePera = frutas.findIndex(fruta => fruta === 'pera');
console.log("Índice de 'pera':", indicePera); // 2

// 2. Encuentra el índice de la primera fruta con más de 5 letras
const indiceLargo = frutas.findIndex(fruta => fruta.length > 5);
console.log("Índice de primera fruta con > 5 letras:", indiceLargo); // 0 ('manzana')



// =====================================
// 7️⃣ ESTRUCTURA Set
// =====================================
console.log("\n=== Set ===");
const numerosDuplicados = [1, 2, 2, 3, 4, 4, 5];

// 1. Crea un Set para eliminar los duplicados
const sinDuplicadosSet = new Set(numerosDuplicados);
console.log("Set sin duplicados:", sinDuplicadosSet);

// 2. Convierte el Set nuevamente a un arreglo sin duplicados
const arregloSinDuplicados = [...sinDuplicadosSet];
console.log("Arreglo sin duplicados:", arregloSinDuplicados);

// 3. Agrega un nuevo número al Set y verifica si ya existe
sinDuplicadosSet.add(6);
console.log("¿El número 6 existe en el Set?", sinDuplicadosSet.has(6)); // true



// =====================================
// 8️⃣ PRÁCTICA FINAL
// =====================================
console.log("\n=== Práctica Completa ===");
const personas = [
  { nombre: 'Ana', edad: 17, ciudad: 'Madrid' },
  { nombre: 'Luis', edad: 25, ciudad: 'México' },
  { nombre: 'Carmen', edad: 30, ciudad: 'Madrid' },
  { nombre: 'Pedro', edad: 19, ciudad: 'Lima' }
];

// 1. Filtra las personas mayores de 18 años
const mayores = personas.filter(p => p.edad > 18);
console.log("Personas mayores de 18:", mayores);

// 2. Usa some() para saber si hay alguien de "Madrid"
const hayMadrid = personas.some(p => p.ciudad === 'Madrid');
console.log("¿Hay alguien de Madrid?", hayMadrid);

// 3. Usa every() para verificar si todos son mayores de edad
const todosMayoresEdad = personas.every(p => p.edad >= 18);
console.log("¿Todos son mayores de edad?", todosMayoresEdad);

// 4. Usa find() para obtener la primera persona de "México"
const personaMexico = personas.find(p => p.ciudad === 'México');
console.log("Primera persona de México:", personaMexico);

// 5. Usa findIndex() para obtener la posición de alguien llamado "Ana"
const indiceAna = personas.findIndex(p => p.nombre === 'Ana');
console.log("Posición de Ana:", indiceAna);
