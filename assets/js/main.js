//let le dice al interprete que esto es una variable
let nombre = "camila osorio r."

let saludo = "hola"

//esto es una contante, no cambia
const pi = "3.141516"








//este console.log manda al navegador todo lo que le pasemos
console.log("hola mundo!!!!!")



//esto es texto y se escribe con comillas dobles
let texto = "esto es string"

//tipo de dato numero, va sin comillas
let numero = 1234567890

//tipo de dato booleano
//representa si es verdadero o falso
let verdadero = true
let falso = false

let esmayor = true

//concatenacion une textos o variables en un solo string
let nombre1 = "camila andera"
let nombre2 = "osorio ramos"
let edad = 32

console.log("hola me llamo " + nombre1 + " " + nombre2 + " " + "y tengo" + " " + edad + " " + "años");




//operadores matematicos son para realizar operaciones aritmeticas
let a = 1
let b = 2

//suma
console.log(a + b);
//resta
console.log(a - b);
//multiplicacion
console.log(a * b);
//division
console.log(a / b);
//modulo
console.log(a % b);



let pepito = document.getElementById("pepito");



pepito.addEventListener("mouseover", function(){
    pepito.style.color = "green";
});

let nota = 7;

if (nota >= 4){

console.log("aprobado")
}else {
    console.log("repitio !!!");
}


function saludar(nombre2) {
    console.log(" hola " + nombre2)
}

saludar("Mateo")
saludar("thommas")
saludar("jeol")
saludar("florcita")


