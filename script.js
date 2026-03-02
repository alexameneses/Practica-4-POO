//FUNCIÓN TRADICIONAL PAR o impar
function esPar() {
    const primero = Number(document.getElementById("tradn1").value);
    //Validación de números
    if(primero < 0 || !Number.isInteger(primero)){
        alert("Sólo números enteros positivos");
        return;
    }
    if (primero % 2 === 0) {
        document.getElementById("resultado1").innerHTML = "El número es par:  " + primero;
    } else { document.getElementById("resultado1").innerHTML = "El número es impar: " + primero}
    
}
//FUNCIÓN ANÓNIMA PARA CALCULAR EL FACTORIAL:
const funcion = function(f) {
    let facto = 1;
    let factorial = Number(document.getElementById("f").value);
    //Validación de números
    if( factorial < 0 || !Number.isInteger(factorial)){
        alert("Sólo números enteros positivos");
        return;
    }
    for(let i=1; i<=factorial; i++) {
        facto *= i;
    document.getElementById("resultado2").innerHTML = "El factorial es: " + facto;
    }
}

//FUNCIÓN ARROW PARA EL CUADRADO DE UN NÚMERO:

const calcularCuadrado = () => {
    let num = Number(document.getElementById("cuadrado").value);
    //Validación de números
    if(num < 0 || !Number.isInteger(num)){
        alert("Sólo números enteros positivos");
        return;
    }
    let resultado = num * num;
    document.getElementById("resultado3").innerHTML = "El cuadrado de " + num + " es: " + resultado;
}
document.getElementById("boton").addEventListener("click", calcularCuadrado);

//#############################################################################################3
//COMPARACIÓN DE FUNCIONES

//FUNCIÓN TRADICIONAL:
function funcionTradicional() {
    const cuadrado1 = 5 * 5;
    document.getElementById("tradicional").innerHTML = "El cuadrado de 5 es: " + cuadrado1;
}
//FUNCIÓN ANÓNIMA:
const anonima = function (a) {
    a = 5;
    const cuadrado2 = a * a;
    document.getElementById("anonima").innerHTML = "El cuadrado de 5 es: " + cuadrado2;
}
//FUNCION ARROW:
const otroCuadrado = () => {
    const cuadrado3 = 5*5;
    document.getElementById("arrow").innerHTML = "El cuadraro de 5 es: " + cuadrado3;
 }

//COMBINACIÓN DE FUNCIONES:
//Función arrow, es la última función mandada a llamar
const multiplicacion = (numero) => numero * 10;
//Función principal tradicional
function combinarFunciones(){
    let numero = Number(document.getElementById("numerox").value);
    if(numero < 0 || !Number.isInteger(numero)){
        alert("Sólo números enteros positivos");
        return;
    }
    //función anonima
    let anonimax = function () {
        let resultado = multiplicacion(numero);
        document.getElementById("mostrarResultados").innerHTML = "El resultado final es: " + resultado;
    }
    anonimax();
}
//###############################################################################################
//RETO INTEGRADO
function retoCalculadora() {
    let numeroReto = 10;
    let numeroRetos2= 20;
    let validacion ="";
    let ressuma = ";"
//VALIDACIÓN DE LOS NÚMEROS CON FUNCIÓN TRADICIONAL
    function validarDatos() {

        if (numeroReto > 0) {
            validacion += "El número: " + numeroReto + " es positivo " + "<br>"
        } else if (numeroReto < 0) {
            validacion += "El número: " + numeroReto + " es negativo " + "<br>"
        } else  
            validacion += "El número: " + numeroReto + " es cero " + "<br>"
        if (numeroRetos2 > 0) {
           validacion +="El número: " + numeroRetos2 + " es positivo " + "<br>"
        } else if (numeroRetos2 < 0) {
            validacion +="El número: " + numeroRetos2 + " es negativo " + "<br>"
        } else  
            validacion +="El número: " + numeroRetos2 + " es cero " + "<br>"
        }
    //Mandamos a llamar a la función para que aparezcan al llamar a la funcion principal
    validarDatos();
        const Sumar = function (numeroReto, numeroRetos2) {
            const resultadoSuma = numeroReto + numeroRetos2;
            ressuma += "El resultado de la suma es: " + resultadoSuma + "<br>";
        }
         const restar = function (numeroReto, numeroRetos2) {
            const resultadoResta = numeroReto - numeroRetos2;
            ressuma += "El resultado de la resta es: " + resultadoResta + "<br>";
        }
        Sumar(numeroReto, numeroRetos2);
        restar(numeroReto, numeroRetos2);

        const multiReto = (a, b) => a*b;
        let resultadoMulti = multiReto(numeroReto, numeroRetos2);
        ressuma += "El resultado de la multiplicación es: " + resultadoMulti + "<br>"
        
        document.getElementById("validaciones").innerHTML ="Los números utilizados son: "+ numeroReto +" y "+ numeroRetos2 + "<br>" + 
        validacion + ressuma;
    }
function borrarDatos(){
      document.getElementById("tradn1").value = "";
      document.getElementById("tradn2").value = "";
      document.getElementById("f").value = "";
      document.getElementById("cuadrado").value = "";
      document.getElementById("numerox").value = "";
      document.getElementById("resultado1").innerHTML = "";
      document.getElementById("resultado2").innerHTML = "";
      document.getElementById("resultado3").innerHTML = "";
      document.getElementById("tradicional").innerHTML = "";
      document.getElementById("anonima").innerHTML = "";
      document.getElementById("arrow").innerHTML = "";
      document.getElementById("mostrarResultados").innerHTML = "";
      document.getElementById("validaciones").innerHTML = "";
     }

