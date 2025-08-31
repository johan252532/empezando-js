// Varriables 

let edad = 30; 
const PI = 3.14;

// Tipos de datos 
const nombre = "juan";
const numero = 42;
const num2 = 42.2;
const booleano = true;
const nulo = null;
const indefinido = undefined;
const simbolo = Symbol("mi simbolo");
const objeto = { nombre:"juan", edad: 30};
const arreglo = [1, 2, 3, 4, 5];
// operador basico 
const suma = 5 + 3;
const resta = 5 - 3;
const multiplicacion = 5 * 3;
const divicion = 5 / 3;
const posiento = 5 % 3;


// condciones 
//*  
const numero1 = 100; 
const numero2 = 150;


if (numero1 == numero2){
    alert ("numero1 es igual que numero2");
    
}
else if  (numero1 >= numero2){
    alert("el numero1 es mayor al numero2")
}
else{
    alert("el numero1 no es mayor a el numero2");
}



function CambiarDeltitulo(){
    const titulo = document.getElementById("titulo");
    titulo.innerText = "soleado";
    titulo.style.color = "yellow";
    titulo.style.backgroundColor = "red";

    const boton = document.getElementById("boton");
    boton.style.color = "black";
    boton.style.backgroundColor = "yellow";
    
}

function CambiarDeltitulo2(){
    const titulo2 = document.getElementById("titulo2");
    titulo2.innerText = "nublado";
    titulo2.style.color = "white";
    titulo2.style.backgroundColor = "black";

    const boton = document.getElementById("boton2");
    boton2.style.color = "white";
    boton2.style.backgroundColor = "black";

}

function CambiarDeltitulo3(){
    const titulo3 = document.getElementById("titulo3");
    titulo3.innerText = "lluvioso";
    titulo3.style.color = "black";
    titulo3.style.backgroundColor = "green";

    const boton = document.getElementById("boton3");
    boton3.style.color = "black";
    boton3.style.backgroundColor = "green";

}




