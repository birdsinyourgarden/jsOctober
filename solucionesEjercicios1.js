// ==============================
// EJERCICIOS RESUELTOS
// ==============================

// ------------------------------
// CONDICIONALES
// ------------------------------

console.log("Ejercicio 1: if simple");
function esAdultoMayor(edad) {
    return edad > 65;
}

console.log(esAdultoMayor(70)); // true
console.log(esAdultoMayor(50)); // false

console.log("\nEjercicio 2: if-else");
function verificarTemperatura(temp) {
    return temp >= 30 ? 'Hace calor' : 'Hace frío';
}

console.log(verificarTemperatura(32)); // 'Hace calor'
console.log(verificarTemperatura(20)); // 'Hace frío'

console.log("\nEjercicio 3: if-else if");
function clasificarEdad(edad) {
    if (edad <= 12) return 'Niño';
    else if (edad <= 17) return 'Adolescente';
    else if (edad <= 64) return 'Adulto';
    else return 'Adulto mayor';
}

console.log(clasificarEdad(10)); // 'Niño'
console.log(clasificarEdad(15)); // 'Adolescente'
console.log(clasificarEdad(30)); // 'Adulto'
console.log(clasificarEdad(70)); // 'Adulto mayor'

console.log("\nEjercicio 4: switch");
function obtenerColor(num) {
    switch(num) {
        case 1: return 'Rojo';
        case 2: return 'Verde';
        case 3: return 'Azul';
        default: return 'Color desconocido';
    }
}

console.log(obtenerColor(1)); // 'Rojo'
console.log(obtenerColor(3)); // 'Azul'
console.log(obtenerColor(5)); // 'Color desconocido'

console.log("\nEjercicio 5: Condicional ternario");
function esPositivo(num) {
    return num >= 0 ? 'Positivo' : 'Negativo';
}

console.log(esPositivo(5));  // 'Positivo'
console.log(esPositivo(-3)); // 'Negativo'

console.log("\nEjercicio 6: Combinación de condicionales");
function puedeVotar(edad, nacionalidad) {
    return edad >= 18 && nacionalidad === 'sí';
}

console.log(puedeVotar(20, 'sí'));  // true
console.log(puedeVotar(16, 'sí'));  // false
console.log(puedeVotar(25, 'no'));  // false

// ------------------------------
// BUCLES
// ------------------------------

console.log("\nEjercicio 7: Bucle for");
function imprimirPares() {
    for(let i=2; i<=20; i+=2){
        console.log(i);
    }
}

imprimirPares();

console.log("\nEjercicio 8: Bucle for (suma)");
function sumarPares(n) {
    let suma = 0;
    for(let i=2; i<=n; i+=2){
        suma += i;
    }
    return suma;
}

console.log(sumarPares(10)); // 30

console.log("\nEjercicio 9: Bucle while");
function contarImpares(n) {
    let i = 1;
    while(i <= n){
        console.log(i);
        i += 2;
    }
}

contarImpares(10);

console.log("\nEjercicio 10: Bucle do-while");
function pedirContraseña(intentos) {
    let i = 0;
    let encontrado = false;
    do {
        console.log(`Intento ${i+1}: ${intentos[i]}`);
        if(intentos[i] === 'admin') encontrado = true;
        i++;
    } while(!encontrado && i < intentos.length);
    console.log('¡Contraseña correcta!');
}

const intentos = ['1234', 'qwerty', 'admin'];
pedirContraseña(intentos);

console.log("\nEjercicio 11: Bucle for (array)");
function multiplicarArray(arr) {
    return arr.reduce((acc, val) => acc * val, 1);
}

console.log(multiplicarArray([1, 2, 3, 4])); // 24

console.log("\nEjercicio 12: Bucle while (factorial)");
function factorial(n) {
    let res = 1;
    while(n > 1){
        res *= n;
        n--;
    }
    return res;
}

console.log(factorial(5)); // 120

// ------------------------------
// forEach y map
// ------------------------------

console.log("\nEjercicio 13: forEach básico");
const numeros = [1,2,3,4,5];
numeros.forEach(n => console.log(n*n));

console.log("\nEjercicio 14: forEach con índice");
const nombres = ['Ana','Juan','María'];
nombres.forEach((nombre,i)=>console.log(`Nombre en índice ${i}: ${nombre}`));

console.log("\nEjercicio 15: forEach con objetos");
const empleados = [
    { nombre:'Luis', salario:1200 },
    { nombre:'Eva', salario:1500 }
];
empleados.forEach(e => console.log(`${e.nombre} gana ${e.salario} euros`));

console.log("\nEjercicio 16: map básico");
const cubos = numeros.map(n => n**3);
console.log(cubos);

console.log("\nEjercicio 17: map con strings");
const palabras = ['hola','mundo','js'];
const mayus = palabras.map(p => p.toUpperCase());
console.log(mayus);

console.log("\nEjercicio 18: map con objetos");
const edades = empleados.map(e => e.salario);
console.log(edades);

console.log("\nEjercicio 19: Combinación map + forEach");
let suma = 0;
edades.forEach(e => suma += e);
console.log("Las edades son:", edades);
console.log("La suma de todas las edades es:", suma);

// ------------------------------
// FUNCIONES
// ------------------------------

console.log("\nEjercicio 20: Tipos de funciones");
function restar(a,b){ return a-b; }
const modulo = function(a,b){ return a%b; }

console.log(restar(10,3));
console.log(modulo(10,3));

console.log("\nEjercicio 21: Métodos");
const banco = {
    saldo: 1000,
    depositar(cant){ this.saldo += cant; return this.saldo; },
    retirar(cant){ this.saldo -= cant; return this.saldo; },
    consultarSaldo(){ return this.saldo; }
};

console.log(banco.depositar(500));
console.log(banco.retirar(200));
console.log(banco.consultarSaldo());

console.log("\nEjercicio 22: Parámetros por defecto");
function multiplicarPor(n, factor=2){
    return n*factor;
}

console.log(multiplicarPor(5));
console.log(multiplicarPor(5,3));

console.log("\nEjercicio 23: Funciones que retornan valores");
function esMultiploDe5(n){ return n%5 === 0; }

console.log(esMultiploDe5(10));
console.log(esMultiploDe5(7));

console.log("\nEjercicio 24: Arrow functions");
const sumarDos = n => n+2;
console.log(sumarDos(5));

console.log("\nEjercicio 25: Funciones como argumentos");
function aplicarOperacionAvanzada(a,b,func){ return func(a,b); }
function multiplicar(a,b){ return a*b; }

console.log(aplicarOperacionAvanzada(3,4,multiplicar));

console.log("\nEjercicio 26: Closure simple");
function generadorDeID(){
    let id = 0;
    return function(){ id++; return id; }
}
const nuevoID = generadorDeID();
console.log(nuevoID());
console.log(nuevoID());
console.log(nuevoID());

console.log("\nEjercicio 27: Closure con configuración");
function contadorInicial(inicio=5){
    let c = inicio;
    return function(){ c++; return c; }
}
const contarDesde5 = contadorInicial();
console.log(contarDesde5());
console.log(contarDesde5());

// ------------------------------
// EJERCICIOS COMBINADOS
// ------------------------------

console.log("\nEjercicio 28: Condicional + bucle");
function imprimirMultiplos(n, limite){
    for(let i=n; i<=limite; i+=n){
        console.log(i);
    }
}

imprimirMultiplos(3,15);

console.log("\nEjercicio 29: Array + condicional");
function filtrarPares(arr){
    return arr.filter(n => n%2===0);
}

console.log(filtrarPares([1,2,3,4,5,6]));

console.log("\nEjercicio 30: Objeto + map + función");
const grupo = [
    {nombre:'Ana', edad:25},
    {nombre:'Luis', edad:30},
    {nombre:'Eva', edad:30}
];

function promediarEdades(arr){
    const total = arr.reduce((acc,p) => acc+p.edad, 0);
    return total/arr.length;
}

console.log(promediarEdades(grupo));